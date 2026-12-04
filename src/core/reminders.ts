// Which notifications to schedule, from the family's setup. Pure: the caller supplies the time.
import type { MyData } from './myData.ts';

export type Screen = 'family' | 'habits' | 'places';
export type Reminder = { id: number; at: Date; title: string; body: string; open: Screen };

export const DAYS = 14;
const MEMORY_HOUR = 11;
const THINGS_HOUR = 16;

/** Habits at their set times, one family memory and one "your things" prompt a day. Past times are left out. */
export function planReminders(data: MyData, now: Date): Reminder[] {
  const out: Reminder[] = [];
  for (let day = 0; day < DAYS; day++) {
    const at = (hour: number, minute: number) => new Date(now.getFullYear(), now.getMonth(), now.getDate() + day, hour, minute);
    data.habits.forEach((habit, i) => {
      const [hour, minute] = habit.time.split(':').map(Number);
      out.push({ id: 1000 + day * 10 + i, at: at(hour, minute), title: habit.title, body: habit.steps || 'Tap to see what to do.', open: 'habits' });
    });
    if (data.family.length) {
      const person = data.family[day % data.family.length];
      out.push({ id: 2000 + day, at: at(MEMORY_HOUR, 0), title: `${person.name}, ${person.relationship}`, body: 'Tap to see a memory together.', open: 'family' });
    }
    if (data.places.length) {
      const place = data.places[day % data.places.length];
      out.push({ id: 3000 + day, at: at(THINGS_HOUR, 0), title: `Do you want your ${place.label}?`, body: place.note || 'Tap to see where it is.', open: 'places' });
    }
  }
  return out.filter((r) => r.at > now);
}
