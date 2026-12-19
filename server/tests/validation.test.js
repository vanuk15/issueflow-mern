import test from 'node:test';
import assert from 'node:assert/strict';
import { validate } from '../routes/issues.js';

test('requires a nonempty title on create', () => {
  assert.equal(validate({ title: '   ' }, true), 'Title is required');
});
test('rejects invalid priority', () => {
  assert.equal(validate({ title: 'Fix login', priority: 'Urgent' }, true), 'Invalid priority');
});
test('accepts valid issue', () => {
  assert.equal(validate({ title: 'Fix login', priority: 'High', status: 'Open' }, true), null);
});
test('rejects unknown fields', () => {
  assert.equal(validate({ title: 'Fix', admin: 'yes' }, true), 'Unknown field: admin');
});
