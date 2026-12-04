// Routine completion logic (contract v1.0). Pure functions: no storage, clock or notifications.
// The caller supplies the local calendar date as YYYY-MM-DD.

// Local structural types until Codex adds src/shared/contracts.ts.
// Then replace these with: import type { Routine, RoutineState, CompletionResult } from '../shared/contracts';
type RoutineState = { version: 1; completedOnByRoutineId: Record<string, string> };
type CompletionResult =
  | { ok: true; state: RoutineState }
  | { ok: false; error: 'unknown_routine' | 'invalid_local_date' };
type RoutineRef = { id: string };

const DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

function isValidLocalDate(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  const match = DATE_PATTERN.exec(value);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year < 1 || month < 1 || month > 12 || day < 1) return false;
  const leap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  const daysInMonth = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][month - 1];
  return day <= daysInMonth;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function emptyState(): RoutineState {
  return { version: 1, completedOnByRoutineId: {} };
}

export function readRoutineState(raw: string | null): RoutineState {
  if (typeof raw !== 'string') return emptyState();
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return emptyState();
  }
  if (!isPlainObject(parsed) || parsed.version !== 1) return emptyState();
  const saved = parsed.completedOnByRoutineId;
  if (!isPlainObject(saved)) return emptyState();
  // Object.fromEntries defines own data properties, so a saved "__proto__" key stays plain data.
  const completedOnByRoutineId = Object.fromEntries(
    Object.entries(saved).filter(([, date]) => isValidLocalDate(date)),
  ) as Record<string, string>;
  return { version: 1, completedOnByRoutineId };
}

export function completeRoutine(
  state: RoutineState,
  routines: readonly RoutineRef[],
  routineId: string,
  localDate: string,
): CompletionResult {
  if (!routines.some((routine) => routine.id === routineId)) return { ok: false, error: 'unknown_routine' };
  if (!isValidLocalDate(localDate)) return { ok: false, error: 'invalid_local_date' };
  return {
    ok: true,
    state: {
      version: 1,
      completedOnByRoutineId: { ...state.completedOnByRoutineId, [routineId]: localDate },
    },
  };
}

export function isRoutineDone(state: RoutineState, routineId: string, localDate: string): boolean {
  if (!isValidLocalDate(localDate)) return false;
  const map = state.completedOnByRoutineId;
  return Object.hasOwn(map, routineId) && map[routineId] === localDate;
}
