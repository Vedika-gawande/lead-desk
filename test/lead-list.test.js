import { test } from 'node:test';
import assert from 'node:assert/strict';
import { startTestServer, addUser } from './helpers.js';

test('the leads list uses the same number of queries however many leads there are', async (context) => {
  const t = await startTestServer();
  context.after(t.close);

  addUser(t.db, { id: 1, role: 'admin', team: 'sales' });
  const insert = t.db.prepare("INSERT INTO leads (name, email, message, owner_id) VALUES ('A', 'a@test.example', 'Hi', 1)");
  for (let i = 0; i < 50; i++) insert.run();

  // Count every query the API makes from here on.
  const prepare = context.mock.method(t.db, 'prepare');
  const res = await t.request('/api/leads', { userId: 1 });

  assert.equal(res.body.length, 50);
  assert.equal(res.body[0].owner_name, 'User 1');
  assert.equal(res.body[0].notes_count, 0);
  assert.ok(prepare.mock.callCount() <= 2, `made ${prepare.mock.callCount()} queries`);
});