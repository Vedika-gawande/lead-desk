import { test } from 'node:test';
import assert from 'node:assert/strict';
import { startTestServer } from './helpers.js';

test('Leads today counts leads saved in the database since midnight IST', async (context) => {
  const t = await startTestServer({ clock: () => new Date('2026-12-23T09:00:00+05:30') });
  context.after(t.close);

  // Saved by another copy of the API, so this copy never saw them arrive.
  const insert = t.db.prepare(
    "INSERT INTO leads (name, email, message, created_at) VALUES ('A', 'a@test.example', 'Hi', ?)",
  );
  insert.run('2026-12-22T18:00:00.000Z'); // 11:30 PM IST yesterday
  insert.run('2026-12-22T19:00:00.000Z'); // 12:30 AM IST today

  const res = await t.request('/api/stats');
  assert.equal(res.body.leadsToday, 1);
});