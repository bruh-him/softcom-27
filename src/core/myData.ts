// Details the family sets up on the phone. Pure functions: no storage or browser calls.

export type Person = { name: string; relationship: string; phone: string; story: string; photo: string };
export type Habit = { title: string; steps: string; time: string };
export type Place = { label: string; note: string; photo: string };
export type MyData = { version: 1; name: string; home: string; family: Person[]; places: Place[]; habits: Habit[] };

export const MAX_PEOPLE = 4;
export const MAX_PLACES = 4;
export const MAX_HABITS = 6;
export const isTime = (v: string) => /^([01]\d|2[0-3]):[0-5]\d$/.test(v);

// Made-up defaults, shown until the family adds real details. No phone numbers or address.
export const demoData = (): MyData => ({
  version: 1,
  name: 'Ayesha',
  home: '',
  family: [
    { name: 'Sara', relationship: 'your daughter', phone: '', story: 'You and Sara spent a sunny afternoon by the kitchen window.', photo: '' },
    { name: 'Bilal', relationship: 'your son', phone: '', story: '', photo: '' },
  ],
  places: [],
  habits: [],
});

const text = (v: unknown, max: number) => (typeof v === 'string' ? v.slice(0, max) : '');
const record = (v: unknown): Record<string, unknown> => (typeof v === 'object' && v !== null ? (v as Record<string, unknown>) : {});
const list = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
// Only pictures stored as data are accepted, never a web address.
const picture = (v: unknown) => (typeof v === 'string' && /^data:image\/(jpeg|png|webp);base64,/.test(v) ? v : '');

export function readMyData(raw: string | null): MyData {
  let parsed: unknown = null;
  try { parsed = JSON.parse(raw ?? 'null'); } catch { /* unreadable: use the demo */ }
  const d = record(parsed);
  if (d.version !== 1) return demoData();
  return {
    version: 1,
    name: text(d.name, 40),
    home: text(d.home, 200),
    family: list(d.family).map(record)
      .map((p) => ({ name: text(p.name, 40), relationship: text(p.relationship, 40), phone: text(p.phone, 20), story: text(p.story, 200), photo: picture(p.photo) }))
      .filter((p) => p.name).slice(0, MAX_PEOPLE),
    places: list(d.places).map(record)
      .map((p) => ({ label: text(p.label, 40), note: text(p.note, 120), photo: picture(p.photo) }))
      .filter((p) => p.label).slice(0, MAX_PLACES),
    habits: list(d.habits).map(record)
      .map((h) => ({ title: text(h.title, 40), steps: text(h.steps, 200), time: text(h.time, 5) }))
      .filter((h) => h.title && isTime(h.time)).slice(0, MAX_HABITS),
  };
}

/** A dialler link, or null when there are too few digits to call. */
export function telLink(phone: string): string | null {
  const cleaned = phone.replace(/[^\d+]/g, '').replace(/(?!^)\+/g, '');
  return cleaned.replace('+', '').length >= 3 ? `tel:${cleaned}` : null;
}

/** Directions to the saved address, opened in the phone's map. The app never reads the location. */
export function directionsLink(home: string): string | null {
  const address = home.trim();
  return address ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}` : null;
}
