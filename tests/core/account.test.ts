import { test } from 'node:test';
import assert from 'node:assert/strict';
import { authMessage, isDemoAccount, storageSuffix } from '../../src/core/account.ts';

test('a second account on a device cannot read the first one\'s storage', () => {
  assert.equal(storageSuffix(null, null), '');
  assert.equal(storageSuffix('first', 'first'), '');
  assert.equal(storageSuffix('second', 'first'), '.second');
});

test('sign-in errors become plain sentences', () => {
  assert.equal(authMessage('invalid_credentials'), 'That email and password do not match.');
  assert.equal(authMessage(undefined), 'Something went wrong. Try again.');
  assert.equal(authMessage('16'), 'Fingerprint did not work. Try again or use your password.');
  assert.equal(authMessage('passkey_disabled'), 'Fingerprint sign-in is not switched on yet.');
});

test('only an Ayesha account opens with the demo', () => {
  assert.ok(isDemoAccount('ayesha.demo@example.com'));
  assert.ok(isDemoAccount('someone@example.com', 'Ayesha Sample'));
  assert.ok(!isDemoAccount('someone@example.com', 'Sam'));
  assert.ok(!isDemoAccount(undefined, undefined));
});
