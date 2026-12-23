process.env.TZ = 'UTC'; // the live server (AWS Lambda) runs on UTC

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { digestWindow } from '../server/lib/digest.js';

test('summary includes leads from just after midnight IST', () => {
  // The scheduler runs at 9:00 AM IST on 23 December.
  const { start, end } = digestWindow(new Date('2026-12-23T09:00:00+05:30'));
  const lead = new Date('2026-12-22T00:30:00+05:30');

  assert.ok(lead >= start && lead <= end);
});