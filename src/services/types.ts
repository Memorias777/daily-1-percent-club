/**
 * Contratos para la v0.2. Aún no hay implementación: la v0.1 no usa red.
 * Implementa estas interfaces sin tocar las pantallas ni la base de datos.
 */
import type { Entry } from '../database/model';

/** Backup en el Google Drive del usuario (appDataFolder). */
export interface BackupProvider {
  connect(): Promise<void>;
  backup(entries: Entry[]): Promise<void>;
  restore(): Promise<Entry[]>;
}

/** Feed en Supabase: solo se sube lo que el usuario comparte explícitamente. */
export interface ShareProvider {
  shareMilestone(entry: Entry): Promise<void>;
}
