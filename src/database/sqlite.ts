/**
 * Implementación SQLite del diario (Android / iOS). Recibe la base de datos y el
 * almacén de fotos como parámetros para poder probarla sin un teléfono.
 */
import type { SQLiteDatabase } from 'expo-sqlite';

import {
  cleanNote,
  dayKey,
  previousDayKey,
  todayStatus,
  type DiaryStore,
  type Entry,
} from './model.ts';

export interface PhotoFiles {
  save(sourceUri: string): Promise<string>;
  uri(fileName: string): string;
  remove(fileName: string): void;
  removeAll(): void;
  sizeInBytes(): number;
}

/** Cada elemento sube una versión del esquema. Nunca edites uno ya publicado: añade otro. */
const MIGRATIONS: string[] = [
  `
  CREATE TABLE entries (
    day        TEXT    PRIMARY KEY,
    photo_file TEXT    NOT NULL,
    note       TEXT    NOT NULL DEFAULT '',
    category   TEXT    NOT NULL CHECK (category IN ('Deporte', 'Código', 'Estudio', 'Otro')),
    streak     INTEGER NOT NULL,
    created_at TEXT    NOT NULL
  );
  CREATE TABLE settings (
    key   TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );
  `,
];

export async function migrate(db: SQLiteDatabase): Promise<void> {
  await db.execAsync('PRAGMA journal_mode = WAL;');
  const row = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
  for (let version = row?.user_version ?? 0; version < MIGRATIONS.length; version++) {
    await db.withTransactionAsync(async () => {
      await db.execAsync(MIGRATIONS[version]);
      await db.execAsync(`PRAGMA user_version = ${version + 1}`);
    });
  }
}

const SELECT_ENTRY = `
  SELECT day, photo_file AS photoFile, note, category, streak, created_at AS createdAt
  FROM entries
`;

/** En la base solo va el nombre del archivo: iOS cambia la ruta completa al actualizar la app. */
type Row = Omit<Entry, 'photoUri'> & { photoFile: string };

export function createSqliteDiary(
  open: () => Promise<SQLiteDatabase>,
  photos: PhotoFiles,
): DiaryStore {
  const toEntry = ({ photoFile, ...row }: Row): Entry => ({ ...row, photoUri: photos.uri(photoFile) });

  return {
    async getTodayStatus(now = new Date()) {
      const db = await open();
      const latest = await db.getFirstAsync<Row>(`${SELECT_ENTRY} ORDER BY day DESC LIMIT 1`);
      return todayStatus(latest ? toEntry(latest) : null, now);
    },

    async addTodayEntry(entry, now = new Date()) {
      const db = await open();
      const fileName = await photos.save(entry.sourceUri);
      try {
        // La racha se calcula en la misma sentencia (atómico).
        await db.runAsync(
          `INSERT INTO entries (day, photo_file, note, category, streak, created_at)
           VALUES (?, ?, ?, ?, COALESCE((SELECT streak FROM entries WHERE day = ?), 0) + 1, ?)`,
          [
            dayKey(now),
            fileName,
            cleanNote(entry.note),
            entry.category,
            previousDayKey(now),
            now.toISOString(),
          ],
        );
      } catch (error) {
        photos.remove(fileName); // no dejar fotos huérfanas
        throw error;
      }
    },

    async listEntries() {
      const db = await open();
      const rows = await db.getAllAsync<Row>(`${SELECT_ENTRY} ORDER BY day DESC`);
      return rows.map(toEntry);
    },

    async getPrivacy() {
      const db = await open();
      const row = await db.getFirstAsync<{ value: string }>(
        "SELECT value FROM settings WHERE key = 'privacy'",
      );
      return row?.value === 'milestones' ? 'milestones' : 'local';
    },

    async setPrivacy(privacy) {
      const db = await open();
      await db.runAsync(
        "INSERT INTO settings (key, value) VALUES ('privacy', ?) ON CONFLICT (key) DO UPDATE SET value = excluded.value",
        [privacy],
      );
    },

    async storageUsage() {
      const db = await open();
      const pages = await db.getFirstAsync<{ page_count: number }>('PRAGMA page_count');
      const size = await db.getFirstAsync<{ page_size: number }>('PRAGMA page_size');
      return {
        photos: photos.sizeInBytes(),
        database: (pages?.page_count ?? 0) * (size?.page_size ?? 0),
      };
    },

    async deleteAll() {
      const db = await open();
      await db.execAsync('DELETE FROM entries; DELETE FROM settings;');
      photos.removeAll();
    },
  };
}
