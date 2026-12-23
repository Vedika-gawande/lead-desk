import { test } from 'node:test';
import assert from 'node:assert/strict';
import { startTestServer } from './helpers.js';

test('sending the same enquiry twice saves one lead and sends one email', async (context) => {
  const t = await startTestServer();
  context.after(t.close); // close the server even if the test fails

  const enquiry = {
    method: 'POST',
    body: { name: 'Test Person', email: 'test@mail.example', message: 'Hello', submission_id: 'abc-123' },
  };

  // Two taps on Send, at the same time.
  await Promise.all([t.request('/api/leads', enquiry), t.request('/api/leads', enquiry)]);

  assert.equal(t.db.prepare('SELECT COUNT(*) AS n FROM leads').get().n, 1);
  assert.equal(t.db.prepare('SELECT COUNT(*) AS n FROM outbox').get().n, 1);
});