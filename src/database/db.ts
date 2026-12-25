/** Datos en el teléfono: SQLite + fotos en archivos. La web usa db.web.ts. */
import { openDatabaseAsync, type SQLiteDatabase } from 'expo-sqlite';

import * as photos from '../storage/photos';
import { createSqliteDiary, migrate } from './sqlite';

let database: Promise<SQLiteDatabase> | null = null;

function open(): Promise<SQLiteDatabase> {
  database ??= openDatabaseAsync('unoporciento.db')
    .then(async (db) => {
      await migrate(db);
      return db;
    })
    .catch((error) => {
      database = null; // permite reintentar
      throw error;
    });
  return database;
}

export const diary = createSqliteDiary(open, photos);
