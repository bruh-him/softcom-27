import { test } from 'node:test';
import assert from 'node:assert/strict';
import { allowedMinutes, planDays } from '../../src/core/reminderPlan.ts';

const h = (hour: number) => hour * 60;
const day = { wake: h(7), sleep: h(22), workStart: h(9), workEnd: h(17), freeStart: h(17), freeEnd: h(20) };

test('only free, awake, non-work minutes are allowed', () => {
  const m = allowedMinutes(day);
  assert.equal(m[0], h(17));
  assert.equal(m.at(-1), h(20) - 1);
  assert.equal(allowedMinutes({ ...day, freeStart: h(8), freeEnd: h(10) }).at(-1), h(9) - 1);
});

test('sleeping after midnight and no work are handled', () => {
  const m = allowedMinutes({ wake: h(10), sleep: h(2), workStart: 0, workEnd: 0, freeStart: h(23), freeEnd: h(3) });
  assert.ok(m.includes(h(23)) && m.includes(h(1)));
  assert.ok(!m.includes(h(2)));
});

test('no usable free time gives no plan', () => {
  assert.deepEqual(planDays({ ...day, freeStart: h(10), freeEnd: h(12) }, ['2026-12-05'], {}, () => 0), {});
});

test('one time per date, kept on top-up, redone when no longer allowed', () => {
  const first = planDays(day, ['2026-12-05', '2026-12-06'], {}, () => 0.5);
  const topUp = planDays(day, ['2026-12-06', '2026-12-07'], first, () => 0);
  assert.deepEqual(topUp, { '2026-12-06': first['2026-12-06'], '2026-12-07': h(17) });
  const changed = planDays({ ...day, freeStart: h(20), freeEnd: h(21) }, ['2026-12-06'], first, () => 0);
  assert.deepEqual(changed, { '2026-12-06': h(20) });
});
