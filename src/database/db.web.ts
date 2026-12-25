/** Datos en el navegador: IndexedDB (fotos como Blob). Nada se envía a ningún servidor. */
import {
  cleanNote,
  dayKey,
  previousDayKey,
  todayStatus,
  type DiaryStore,
  type Entry,
  type Privacy,
} from './model';

type Record_ = Omit<Entry, 'photoUri'> & { photo: Blob };

let database: Promise<IDBDatabase> | null = null;

function open(): Promise<IDBDatabase> {
  database ??= new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open('unoporciento', 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore('entries', { keyPath: 'day' });
      request.result.createObjectStore('settings');
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  }).catch((error) => {
    database = null;
    throw error;
  });
  return database;
}

function result<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function completed(transaction: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    transaction.oncomplete = () => resolve();
    transaction.onabort = () => reject(transaction.error);
  });
}

async function allRecords(): Promise<Record_[]> {
  const db = await open();
  const records = await result<Record_[]>(
    db.transaction('entries').objectStore('entries').getAll(),
  );
  return records.reverse(); // getAll ordena por día ascendente
}

/** Una URL por foto, reutilizada para no acumular memoria. */
const urls = new Map<string, string>();

function toEntry({ photo, ...record }: Record_): Entry {
  let url = urls.get(record.createdAt);
  if (!url) {
    url = URL.createObjectURL(photo);
    urls.set(record.createdAt, url);
  }
  return { ...record, photoUri: url };
}

export const diary: DiaryStore = {
  async getTodayStatus(now = new Date()) {
    const [latest] = await allRecords();
    return todayStatus(latest ? toEntry(latest) : null, now);
  },

  async addTodayEntry(entry, now = new Date()) {
    const photo = await (await fetch(entry.sourceUri)).blob();
    const db = await open();
    const transaction = db.transaction('entries', 'readwrite');
    const done = completed(transaction);
    const store = transaction.objectStore('entries');
    const previous = store.get(previousDayKey(now));
    previous.onsuccess = () => {
      // add (no put): falla si hoy ya está registrado
      store.add({
        day: dayKey(now),
        photo,
        note: cleanNote(entry.note),
        category: entry.category,
        streak: (previous.result?.streak ?? 0) + 1,
        createdAt: now.toISOString(),
      } satisfies Record_);
    };
    await done;
    // Pide al navegador que no borre los datos si le falta espacio.
    navigator.storage?.persist?.().catch(() => {});
  },

  async listEntries() {
    return (await allRecords()).map(toEntry);
  },

  async getPrivacy() {
    const db = await open();
    const value = await result(db.transaction('settings').objectStore('settings').get('privacy'));
    return value === 'milestones' ? 'milestones' : 'local';
  },

  async setPrivacy(privacy: Privacy) {
    const db = await open();
    const transaction = db.transaction('settings', 'readwrite');
    transaction.objectStore('settings').put(privacy, 'privacy');
    await completed(transaction);
  },

  async storageUsage() {
    const records = await allRecords();
    return {
      photos: records.reduce((total, record) => total + record.photo.size, 0),
      database: new Blob([JSON.stringify(records.map(({ photo, ...rest }) => rest))]).size,
    };
  },

  async deleteAll() {
    const db = await open();
    const transaction = db.transaction(['entries', 'settings'], 'readwrite');
    transaction.objectStore('entries').clear();
    transaction.objectStore('settings').clear();
    await completed(transaction);
    urls.forEach((url) => URL.revokeObjectURL(url));
    urls.clear();
  },
};
