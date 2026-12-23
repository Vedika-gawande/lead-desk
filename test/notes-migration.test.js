import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, copyFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { openDb, migrate } from '../server/db.js';
import { addUser } from './helpers.js';

test('notes written before the content column keep their text', () => {
  // Build the database as it was before migration 003.
  const oldDir = mkdtempSync(join(tmpdir(), 'lead-desk-'));
  for (const file of ['001_init.sql', '002_notes.sql']) {
    copyFileSync(join('server/migrations', file), join(oldDir, file));
  }
  const db = openDb();
  migrate(db, oldDir);

  addUser(db, { id: 1, role: 'admin', team: 'sales' });
  const { lastInsertRowid } = db
    .prepare("INSERT INTO leads (name, email, message, team) VALUES ('A', 'a@test.example', 'Hi', 'sales')")
    .run();
  db.prepare("INSERT INTO notes (lead_id, author_id, body) VALUES (?, 1, 'Called back')").run(lastInsertRowid);

  // Apply everything else.
  migrate(db);

  assert.equal(db.prepare('SELECT content FROM notes').get().content, 'Called back');
  rmSync(oldDir, { recursive: true });
});