import { test } from 'node:test';
import assert from 'node:assert/strict';
import { startTestServer, addUser } from './helpers.js';

test('a sales manager cannot see or change Accounts leads', async (context) => {
  const t = await startTestServer();
  context.after(t.close);

  addUser(t.db, { id: 1, role: 'manager', team: 'sales' });
  const { lastInsertRowid: id } = t.db
    .prepare("INSERT INTO leads (name, email, message, team) VALUES ('A', 'a@test.example', 'Hi', 'accounts')")
    .run();

  const list = await t.request('/api/leads', { userId: 1 });
  assert.deepEqual(list.body, []);

  const detail = await t.request(`/api/leads/${id}`, { userId: 1 });
  assert.equal(detail.status, 404);

  const note = await t.request(`/api/leads/${id}/notes`, { method: 'POST', userId: 1, body: { text: 'x' } });
  assert.equal(note.status, 404);
});
test('a sales member sees only their own or unassigned sales leads', async (context) => {
  const t = await startTestServer();
  context.after(t.close);

  addUser(t.db, { id: 1, role: 'member', team: 'sales' });
  addUser(t.db, { id: 2, role: 'member', team: 'sales' });
  const insert = t.db.prepare("INSERT INTO leads (name, email, message, team, owner_id) VALUES (?, 'a@test.example', 'Hi', ?, ?)");
  insert.run('mine', 'sales', 1);
  insert.run('unassigned', 'sales', null);
  insert.run('colleague', 'sales', 2);
  insert.run('other team', 'accounts', null);

  const res = await t.request('/api/leads', { userId: 1 });
  assert.equal(res.status, 200);
  assert.deepEqual(res.body.map((l) => l.name).sort(), ['mine', 'unassigned']);
});