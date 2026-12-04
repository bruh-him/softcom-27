import { test } from 'node:test';
import assert from 'node:assert/strict';
import { demoData, directionsLink, readMyData, telLink } from '../../src/core/myData.ts';

test('missing or damaged storage gives the made-up demo with no numbers or address', () => {
  for (const raw of [null, '', 'nope', '{}', '{"version":2}']) assert.deepEqual(readMyData(raw), demoData());
  assert.ok(demoData().family.every((p) => p.phone === ''));
  assert.equal(demoData().home, '');
});

test('saved details survive a round trip', () => {
  const data = { ...demoData(), home: '1 Example Road', places: [{ label: 'Keys', note: 'Blue bowl', photo: 'data:image/jpeg;base64,AAAA' }] };
  assert.deepEqual(readMyData(JSON.stringify(data)), data);
});

test('bad entries are dropped and web picture addresses refused', () => {
  const read = readMyData(JSON.stringify({ version: 1, family: [null, { name: '' }, { name: 'A', phone: 5 }], places: [{ label: 'Keys', photo: 'https://example.com/x.jpg' }] }));
  assert.deepEqual(read.family, [{ name: 'A', relationship: '', phone: '', story: '', photo: '' }]);
  assert.equal(read.places[0].photo, '');
});

test('call and directions links', () => {
  assert.equal(telLink('+92 (300) 000-0000'), 'tel:+923000000000');
  assert.equal(telLink(''), null);
  assert.equal(telLink('ab'), null);
  assert.equal(directionsLink('   '), null);
  assert.equal(directionsLink('5 A&B Road'), 'https://www.google.com/maps/dir/?api=1&destination=5%20A%26B%20Road');
});
