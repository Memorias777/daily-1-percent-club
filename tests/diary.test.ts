import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DatabaseSync } from 'node:sqlite';

import { createSqliteDiary, migrate, type PhotoFiles } from '../src/database/sqlite.ts';

/** SQLite real de Node con la misma forma que la base de datos de Expo. */
async function setup() {
  const raw = new DatabaseSync(':memory:');
  const db = {
    execAsync: async (sql: string) => raw.exec(sql),
    runAsync: async (sql: string, params: never[] = []) => raw.prepare(sql).run(...params),
    getFirstAsync: async (sql: string) => raw.prepare(sql).get() ?? null,
    getAllAsync: async (sql: string) => raw.prepare(sql).all(),
    withTransactionAsync: async (task: () => Promise<void>) => task(),
  } as any;
  const files = new Set<string>();
  let next = 0;
  const photos: PhotoFiles = {
    save: async () => {
      const name = `${++next}.jpg`;
      files.add(name);
      return name;
    },
    uri: (name) => `file:///${name}`,
    remove: (name) => void files.delete(name),
    removeAll: () => files.clear(),
    sizeInBytes: () => files.size,
  };
  await migrate(db);
  await migrate(db); // repetirlo no debe fallar
  return { diary: createSqliteDiary(async () => db, photos), files };
}

const at = (y: number, m: number, d: number, h = 12) => new Date(y, m - 1, d, h);
const entry = { sourceUri: 'tmp.jpg', note: '  nota ', category: 'Código' } as const;

test('la racha cruza el año, sigue viva un día y luego se rompe', async () => {
  const { diary } = await setup();
  await diary.addTodayEntry(entry, at(2026, 12, 30, 23));
  await diary.addTodayEntry(entry, at(2026, 12, 31, 0));
  await diary.addTodayEntry(entry, at(2027, 1, 1));

  const today = await diary.getTodayStatus(at(2027, 1, 1));
  assert.equal(today.streak, 3);
  assert.equal(today.todayEntry?.note, 'nota');

  const tomorrow = await diary.getTodayStatus(at(2027, 1, 2));
  assert.deepEqual([tomorrow.streak, tomorrow.todayEntry], [3, null]);
  assert.equal((await diary.getTodayStatus(at(2027, 1, 3))).streak, 0);

  await diary.addTodayEntry(entry, at(2027, 1, 5));
  assert.equal((await diary.getTodayStatus(at(2027, 1, 5))).streak, 1);
  assert.equal((await diary.listEntries())[0].day, '2027-01-05');
});

test('un segundo registro el mismo día falla y no deja foto huérfana', async () => {
  const { diary, files } = await setup();
  await diary.addTodayEntry(entry, at(2027, 1, 1));
  await assert.rejects(diary.addTodayEntry(entry, at(2027, 1, 1, 20)));
  assert.equal(files.size, 1);
});

test('borrar todo limpia registros, fotos y ajustes', async () => {
  const { diary, files } = await setup();
  await diary.addTodayEntry(entry, at(2027, 1, 1));
  await diary.setPrivacy('milestones');
  assert.equal(await diary.getPrivacy(), 'milestones');

  await diary.deleteAll();
  assert.deepEqual(await diary.listEntries(), []);
  assert.equal(await diary.getPrivacy(), 'local');
  assert.equal(files.size, 0);
});
