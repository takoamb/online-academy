import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { saveInquiry } from '../server/inquiries.js';

test('a callback is saved once, and invalid or conflicting retries are rejected', async () => {
  const sqlite = new DatabaseSync(':memory:');
  sqlite.exec(readFileSync('drizzle/0000_inquiries.sql', 'utf8'));
  const db = { prepare: (sql) => ({ bind: (...values) => ({
    run: () => ({ meta: sqlite.prepare(sql).run(...values) }),
    first: () => sqlite.prepare(sql).get(...values)
  }) }) };
  const payload = { id: crypto.randomUUID(), name: 'საცდელი', phone: '+12025550142', course: 'ba' };
  const post = (entry, binding = db) => saveInquiry(new Request('https://academy.example/api/inquiries', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(entry)
  }), binding);
  for (const course of ['ba', 'qa', 'help']) {
    const entry = { ...payload, id: crypto.randomUUID(), course };
    assert.deepEqual(await (await post(entry)).json(), { saved: true });
    assert.equal((await post(entry)).status, 200);
    assert.equal((await post({ ...entry, name: 'Changed' })).status, 409);
  }
  assert.equal(sqlite.prepare('SELECT count(*) AS n FROM inquiries').get().n, 3);
  assert.equal((await post({ ...payload, phone: 'invalid' })).status, 422);
  assert.equal((await post({ ...payload, name: '   ' })).status, 422);
  assert.equal((await post({ ...payload, course: 'other' })).status, 422);
  assert.equal((await post({ ...payload, name: 'a'.repeat(5000) })).status, 413);
  assert.equal((await post(payload, null)).status, 503);
  sqlite.close();
});
