// Pure planning of automatic reminder times. No clock, storage or notification calls here.
// Times are minutes after local midnight; dates are YYYY-MM-DD.

export type DayAnswers = { wake: number; sleep: number; workStart: number; workEnd: number; freeStart: number; freeEnd: number };
export type Plan = Record<string, number>;

// A range may cross midnight. Equal start and end means an empty range.
const within = (m: number, start: number, end: number) =>
  start <= end ? m >= start && m < end : m >= start || m < end;

/** Minutes when the person said they are free, awake and not at work. */
export function allowedMinutes(a: DayAnswers): number[] {
  const out: number[] = [];
  for (let m = 0; m < 1440; m++) {
    if (within(m, a.wake, a.sleep) && within(m, a.freeStart, a.freeEnd) && !within(m, a.workStart, a.workEnd)) out.push(m);
  }
  return out;
}

/** One time per date. Dates already planned keep their time; dates not listed are dropped. */
export function planDays(a: DayAnswers, dates: readonly string[], previous: Plan, random: () => number): Plan {
  const allowed = allowedMinutes(a);
  if (allowed.length === 0) return {};
  return Object.fromEntries(dates.map((date) => [
    date,
    allowed.includes(previous[date]) ? previous[date] : allowed[Math.floor(random() * allowed.length)],
  ]));
}
