import { test } from 'node:test';
import assert from 'node:assert/strict';
import { authMessage, storageSuffix } from '../../src/core/account.ts';

test('a second account on a device cannot read the first one\'s storage', () => {
  assert.equal(storageSuffix(null, null), '');
  assert.equal(storageSuffix('first', 'first'), '');
  assert.equal(storageSuffix('second', 'first'), '.second');
});

test('sign-in errors become plain sentences', () => {
  assert.equal(authMessage('invalid_credentials'), 'That email and password do not match.');
  assert.equal(authMessage(undefined), 'Something went wrong. Try again.');
});
