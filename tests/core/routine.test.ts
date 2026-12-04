// Functional tests for routine completion logic (contract v1.0).
// Run from the repository root: node --test tests/core/routine.test.ts
// All data is synthetic and inline until the shared fixture lands.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { completeRoutine, isRoutineDone, readRoutineState } from '../../src/core/routine.ts';

const routines = [
  {
    id: 'check-mint',
    label: 'Check the mint',
    instruction: 'Look at the mint plant by the window.',
    memoryId: 'memory-mint',
    hourLocal: 9,
    minuteLocal: 0,
  },
  {
    id: 'water-fern',
    label: 'Water the fern',
    instruction: 'Pour one cup of water on the fern.',
    memoryId: 'memory-fern',
    hourLocal: 17,
    minuteLocal: 30,
  },
];

const empty = () => ({ version: 1 as const, completedOnByRoutineId: {} as Record<string, string> });

function deepFreeze<T>(value: T): T {
  if (value && typeof value === 'object') {
    for (const child of Object.values(value)) deepFreeze(child);
    Object.freeze(value);
  }
  return value;
}

function mustComplete(state: ReturnType<typeof empty>, id: string, date: string) {
  const result = completeRoutine(state, routines, id, date);
  assert.equal(result.ok, true, `expected ok for ${id} on ${date}`);
  if (!result.ok) throw new Error('unreachable');
  return result.state;
}

test('contract example: completing check-mint from empty state', () => {
  const result = completeRoutine(empty(), routines, 'check-mint', '2026-12-05');
  assert.equal(
    JSON.stringify(result),
    '{"ok":true,"state":{"version":1,"completedOnByRoutineId":{"check-mint":"2026-12-05"}}}',
  );
  if (!result.ok) throw new Error('unreachable');
  assert.equal(isRoutineDone(result.state, 'check-mint', '2026-12-05'), true);
  assert.equal(isRoutineDone(result.state, 'check-mint', '2026-12-06'), false);
});

test('saved state survives a JSON round trip', () => {
  const state = mustComplete(mustComplete(empty(), 'check-mint', '2026-12-05'), 'water-fern', '2026-12-04');
  const restored = readRoutineState(JSON.stringify(state));
  assert.deepEqual(restored, state);
  assert.equal(isRoutineDone(restored, 'check-mint', '2026-12-05'), true);
  assert.equal(isRoutineDone(restored, 'water-fern', '2026-12-04'), true);
});

test('same-day repeat is idempotent and returns a new state', () => {
  const first = deepFreeze(mustComplete(empty(), 'check-mint', '2026-12-05'));
  const second = mustComplete(first, 'check-mint', '2026-12-05');
  assert.deepEqual(second, first);
  assert.notEqual(second, first);
  assert.notEqual(second.completedOnByRoutineId, first.completedOnByRoutineId);
});

test('next day: routine is available again and can be completed again', () => {
  const day1 = mustComplete(empty(), 'check-mint', '2026-12-05');
  assert.equal(isRoutineDone(day1, 'check-mint', '2026-12-06'), false);
  const day2 = mustComplete(day1, 'check-mint', '2026-12-06');
  assert.deepEqual(day2.completedOnByRoutineId, { 'check-mint': '2026-12-06' });
  assert.equal(isRoutineDone(day2, 'check-mint', '2026-12-06'), true);
  assert.equal(isRoutineDone(day2, 'check-mint', '2026-12-05'), false);
});

test('clock going backward: last successful call wins', () => {
  const later = mustComplete(empty(), 'check-mint', '2026-12-06');
  const earlier = mustComplete(later, 'check-mint', '2026-12-05');
  assert.deepEqual(earlier.completedOnByRoutineId, { 'check-mint': '2026-12-05' });
});

test('two routines stay isolated', () => {
  const a = mustComplete(empty(), 'check-mint', '2026-12-05');
  assert.equal(isRoutineDone(a, 'water-fern', '2026-12-05'), false);
  const ab = mustComplete(a, 'water-fern', '2026-12-05');
  assert.deepEqual(ab.completedOnByRoutineId, { 'check-mint': '2026-12-05', 'water-fern': '2026-12-05' });
  const next = mustComplete(ab, 'water-fern', '2026-12-06');
  assert.equal(next.completedOnByRoutineId['check-mint'], '2026-12-05');
  assert.equal(next.completedOnByRoutineId['water-fern'], '2026-12-06');
});

test('unknown routine ID is rejected without changing state', () => {
  const state = deepFreeze(mustComplete(empty(), 'check-mint', '2026-12-05'));
  const snapshot = JSON.stringify(state);
  for (const id of ['feed-cat', '', 'CHECK-MINT', 'toString', '__proto__']) {
    assert.deepEqual(completeRoutine(state, routines, id, '2026-12-05'), { ok: false, error: 'unknown_routine' }, id);
  }
  assert.equal(JSON.stringify(state), snapshot);
});

test('unknown ID is reported before an impossible date', () => {
  assert.deepEqual(completeRoutine(empty(), routines, 'feed-cat', '2026-02-30'), {
    ok: false,
    error: 'unknown_routine',
  });
});

test('impossible or malformed dates are rejected', () => {
  const state = deepFreeze(empty());
  const bad = [
    '2026-02-30', '2025-02-29', '1900-02-29', '2026-04-31', '2026-13-01', '2026-00-10',
    '2026-12-00', '2026-12-32', '26-12-05', '2026-1-5', '2026-12-05T00:00', ' 2026-12-05',
    '2026/12/05', '', '0000-01-01',
  ];
  for (const date of bad) {
    assert.deepEqual(completeRoutine(state, routines, 'check-mint', date), { ok: false, error: 'invalid_local_date' }, date);
  }
  for (const date of ['2028-02-29', '2000-02-29', '2026-12-31', '2026-01-01']) {
    assert.equal(completeRoutine(state, routines, 'check-mint', date).ok, true, date);
  }
});

test('isRoutineDone returns false for impossible dates and unmatched IDs', () => {
  const state = mustComplete(empty(), 'check-mint', '2026-12-05');
  assert.equal(isRoutineDone(state, 'check-mint', '2026-02-30'), false);
  assert.equal(isRoutineDone(state, 'check-mint', ''), false);
  assert.equal(isRoutineDone(state, 'feed-cat', '2026-12-05'), false);
  assert.equal(isRoutineDone(state, 'toString', '2026-12-05'), false);
  // An impossible date never counts, even if a hand-built state holds the same string.
  const handBuilt = { version: 1 as const, completedOnByRoutineId: { 'check-mint': '2026-02-30' } };
  assert.equal(isRoutineDone(handBuilt, 'check-mint', '2026-02-30'), false);
  // Retired IDs with a saved completion still answer true: the function has no routine list.
  const retired = readRoutineState('{"version":1,"completedOnByRoutineId":{"old-task":"2026-12-05"}}');
  assert.equal(isRoutineDone(retired, 'old-task', '2026-12-05'), true);
});

test('missing, unreadable or unsupported storage gives empty version-1 state', () => {
  const inputs: (string | null)[] = [
    null, '', '   ', 'not json', '{', 'null', '42', '"text"', '[]', 'true',
    '{}',
    '{"version":2,"completedOnByRoutineId":{"check-mint":"2026-12-05"}}',
    '{"version":"1","completedOnByRoutineId":{}}',
    '{"completedOnByRoutineId":{"check-mint":"2026-12-05"}}',
    '{"version":1}',
    '{"version":1,"completedOnByRoutineId":null}',
    '{"version":1,"completedOnByRoutineId":[]}',
    '{"version":1,"completedOnByRoutineId":["2026-12-05"]}',
    '{"version":1,"completedOnByRoutineId":"check-mint"}',
  ];
  for (const raw of inputs) {
    assert.deepEqual(readRoutineState(raw), empty(), String(raw));
  }
});

test('one bad saved entry is dropped and valid entries are kept', () => {
  const raw = JSON.stringify({
    version: 1,
    completedOnByRoutineId: {
      'check-mint': '2026-12-05',
      'water-fern': '2026-02-30',
      numeric: 5,
      nothing: null,
      nested: { date: '2026-12-05' },
      stamped: '2026-12-05T09:00:00Z',
    },
    extra: 'ignored',
  });
  assert.deepEqual(readRoutineState(raw), { version: 1, completedOnByRoutineId: { 'check-mint': '2026-12-05' } });
});

test('each empty state is a fresh object', () => {
  const a = readRoutineState(null);
  const b = readRoutineState(null);
  assert.notEqual(a, b);
  assert.notEqual(a.completedOnByRoutineId, b.completedOnByRoutineId);
});

test('a saved __proto__ key stays plain data', () => {
  const state = readRoutineState('{"version":1,"completedOnByRoutineId":{"__proto__":"2026-12-05"}}');
  assert.equal(Object.getPrototypeOf(state.completedOnByRoutineId), Object.prototype);
  assert.equal(Object.hasOwn(state.completedOnByRoutineId, '__proto__'), true);
  assert.equal(({} as Record<string, unknown>)['check-mint'], undefined);
});

test('neither success nor failure mutates the input', () => {
  const input = deepFreeze(mustComplete(empty(), 'check-mint', '2026-12-05'));
  const snapshot = JSON.stringify(input);
  const ok = completeRoutine(input, routines, 'water-fern', '2026-12-05');
  completeRoutine(input, routines, 'check-mint', '2026-12-06');
  completeRoutine(input, routines, 'feed-cat', '2026-12-05');
  completeRoutine(input, routines, 'check-mint', '2026-02-30');
  assert.equal(JSON.stringify(input), snapshot);
  assert.equal(ok.ok, true);
  if (!ok.ok) throw new Error('unreachable');
  assert.notEqual(ok.state, input);
  assert.notEqual(ok.state.completedOnByRoutineId, input.completedOnByRoutineId);
});
