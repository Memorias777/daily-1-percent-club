/**
 * Capa de datos local (SQLite). Es la única parte de la app que conoce el SQL:
 * las pantallas usan estas funciones, nunca consultas directas.
 *
 * Las fotos NO se guardan aquí, solo el nombre del archivo (ver storage/photos.ts).
 */
import type { SQLiteDatabase } from 'expo-sqlite';

export const DATABASE_NAME = 'unoporciento.db';

export const CATEGORIES = ['Deporte', 'Código', 'Estudio', 'Otro'] as const;
export type Category = (typeof CATEGORIES)[number];

export const NOTE_MAX_LENGTH = 140;

export interface Entry {
  id: number;
  /** Día local en formato YYYY-MM-DD. Solo hay un registro por día. */
  day: string;
  /** Nombre del archivo, no la ruta completa: iOS cambia la ruta al actualizar la app. */
  photoFile: string;
  note: string;
  category: Category;
  /** Racha alcanzada con este registro. */
  streak: number;
  /** ISO 8601 (UTC). */
  createdAt: string;
}

export type NewEntry = Pick<Entry, 'photoFile' | 'note' | 'category'>;

export interface TodayStatus {
  /** Racha vigente: sigue viva si el último registro es de hoy o de ayer. */
  streak: number;
  todayEntry: Entry | null;
}

/** Cada elemento sube una versión del esquema. Nunca edites uno ya publicado: añade otro. */
const MIGRATIONS: string[] = [
  `
  CREATE TABLE entries (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    day        TEXT    NOT NULL UNIQUE,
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

/** Se pasa a <SQLiteProvider onInit>. */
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

/** Día según el reloj local (no UTC: a las 23:00 sigue siendo "hoy"). */
export function dayKey(date: Date = new Date()): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

function previousDayKey(date: Date): string {
  return dayKey(new Date(date.getFullYear(), date.getMonth(), date.getDate() - 1));
}

const SELECT_ENTRY = `
  SELECT id, day, photo_file AS photoFile, note, category, streak, created_at AS createdAt
  FROM entries
`;

export async function getTodayStatus(db: SQLiteDatabase, now = new Date()): Promise<TodayStatus> {
  const latest = await db.getFirstAsync<Entry>(`${SELECT_ENTRY} ORDER BY day DESC LIMIT 1`);
  if (!latest || latest.day < previousDayKey(now)) {
    return { streak: 0, todayEntry: null };
  }
  return { streak: latest.streak, todayEntry: latest.day === dayKey(now) ? latest : null };
}

/**
 * Guarda el 1% de hoy. La racha se calcula en la misma sentencia (atómico).
 * Lanza un error si hoy ya tiene registro (day es UNIQUE).
 */
export async function addTodayEntry(
  db: SQLiteDatabase,
  entry: NewEntry,
  now = new Date(),
): Promise<void> {
  await db.runAsync(
    `INSERT INTO entries (day, photo_file, note, category, streak, created_at)
     VALUES (?, ?, ?, ?, COALESCE((SELECT streak FROM entries WHERE day = ?), 0) + 1, ?)`,
    [
      dayKey(now),
      entry.photoFile,
      entry.note.trim().slice(0, NOTE_MAX_LENGTH),
      entry.category,
      previousDayKey(now),
      now.toISOString(),
    ],
  );
}

/** Historial para el Diario, del más reciente al más antiguo. */
export function listEntries(db: SQLiteDatabase): Promise<Entry[]> {
  return db.getAllAsync<Entry>(`${SELECT_ENTRY} ORDER BY day DESC`);
}

/** Bytes que ocupa la base de datos (para Ajustes). */
export async function databaseSizeInBytes(db: SQLiteDatabase): Promise<number> {
  const pages = await db.getFirstAsync<{ page_count: number }>('PRAGMA page_count');
  const size = await db.getFirstAsync<{ page_size: number }>('PRAGMA page_size');
  return (pages?.page_count ?? 0) * (size?.page_size ?? 0);
}

/** 'local' (por defecto): nada sale del dispositivo. 'milestones': permite compartir hitos (v0.2). */
export const PRIVACY_SETTING = 'privacy';
export type Privacy = 'local' | 'milestones';

export async function getSetting(db: SQLiteDatabase, key: string): Promise<string | null> {
  const row = await db.getFirstAsync<{ value: string }>(
    'SELECT value FROM settings WHERE key = ?',
    [key],
  );
  return row?.value ?? null;
}

export async function setSetting(db: SQLiteDatabase, key: string, value: string): Promise<void> {
  await db.runAsync(
    'INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT (key) DO UPDATE SET value = excluded.value',
    [key, value],
  );
}
