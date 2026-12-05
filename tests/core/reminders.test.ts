import { test } from 'node:test';
import assert from 'node:assert/strict';
import { emptyData } from '../../src/core/myData.ts';
import { DAYS, planReminders } from '../../src/core/reminders.ts';

const now = new Date(2026, 11, 5, 12, 0);
const person = (name: string) => ({ name, relationship: 'family', phone: '', story: '', photo: '' });
const data = { ...emptyData(), family: [person('Sara'), person('Bilal')], habits: [{ title: 'Feed the cat', steps: '', time: '08:00' }, { title: 'Stretch', steps: '', time: '18:30' }] };

test('past times are skipped and IDs are unique', () => {
  const plan = planReminders(data, now);
  assert.ok(plan.every((r) => r.at > now));
  assert.equal(new Set(plan.map((r) => r.id)).size, plan.length);
  assert.equal(plan.filter((r) => r.title === 'Feed the cat').length, DAYS - 1);
  assert.equal(plan.filter((r) => r.title === 'Stretch').length, DAYS);
});

test('family memories take turns; no places means no prompt about things', () => {
  const plan = planReminders(data, now);
  const family = plan.filter((r) => r.open === 'family').map((r) => r.title.split(',')[0]);
  assert.deepEqual(family.slice(0, 3), ['Bilal', 'Sara', 'Bilal']);
  assert.equal(plan.filter((r) => r.open === 'places').length, 0);
});
