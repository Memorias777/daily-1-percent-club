/** Reglas y tipos comunes a móvil (SQLite) y web (IndexedDB). Sin dependencias: se prueba solo. */

export const CATEGORIES = ['Deporte', 'Código', 'Estudio', 'Otro'] as const;
export type Category = (typeof CATEGORIES)[number];

export const NOTE_MAX_LENGTH = 140;

/** 'local' (por defecto): nada sale del dispositivo. 'milestones': permite compartir hitos (v0.2). */
export type Privacy = 'local' | 'milestones';

export interface Entry {
  /** Día local en formato YYYY-MM-DD. Solo hay un registro por día. */
  day: string;
  /** Lista para usarse en <Image>. */
  photoUri: string;
  note: string;
  category: Category;
  /** Racha alcanzada con este registro. */
  streak: number;
  /** ISO 8601 (UTC). */
  createdAt: string;
}

export interface NewEntry {
  /** Foto temporal del picker; la capa de datos la copia a almacenamiento permanente. */
  sourceUri: string;
  note: string;
  category: Category;
}

export interface TodayStatus {
  /** Racha vigente: sigue viva si el último registro es de hoy o de ayer. */
  streak: number;
  todayEntry: Entry | null;
}

/** Lo que las pantallas pueden hacer con los datos. */
export interface DiaryStore {
  getTodayStatus(now?: Date): Promise<TodayStatus>;
  /** Falla si hoy ya tiene registro. */
  addTodayEntry(entry: NewEntry, now?: Date): Promise<void>;
  /** Del más reciente al más antiguo. */
  listEntries(): Promise<Entry[]>;
  getPrivacy(): Promise<Privacy>;
  setPrivacy(privacy: Privacy): Promise<void>;
  storageUsage(): Promise<{ photos: number; database: number }>;
  /** Borra fotos, registros y ajustes. No se puede deshacer. */
  deleteAll(): Promise<void>;
}

/** Día según el reloj local (no UTC: a las 23:00 sigue siendo "hoy"). */
export function dayKey(date: Date = new Date()): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

export function previousDayKey(date: Date): string {
  return dayKey(new Date(date.getFullYear(), date.getMonth(), date.getDate() - 1));
}

export function todayStatus(latest: Entry | null, now: Date): TodayStatus {
  if (!latest || latest.day < previousDayKey(now)) return { streak: 0, todayEntry: null };
  return { streak: latest.streak, todayEntry: latest.day === dayKey(now) ? latest : null };
}

export function cleanNote(note: string): string {
  return note.trim().slice(0, NOTE_MAX_LENGTH);
}
