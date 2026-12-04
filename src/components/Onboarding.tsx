'use client';
import Link from 'next/link';
import { useEffect, useState, type FormEvent } from 'react';
import type { DayAnswers } from '../core/reminderPlan';
import { isAndroidApp, readSaved, sendTest, turnOff, turnOn } from '../notifications/reminders';
import { routines } from '../shared/fixtures';

const questions: [keyof DayAnswers, string, string][] = [
  ['wake', 'When do you wake up?', '07:00'],
  ['sleep', 'When do you go to sleep?', '22:00'],
  ['workStart', 'When do you usually start work?', '09:00'],
  ['workEnd', 'When do you usually finish work?', '17:00'],
  ['freeStart', 'When does your free time start?', '17:00'],
  ['freeEnd', 'When does your free time end?', '20:00'],
];
const toText = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
const toMinutes = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));

export function Onboarding() {
  const routine = routines[0];
  const [native, setNative] = useState<boolean | null>(null);
  const [values, setValues] = useState(() => Object.fromEntries(questions.map(([k, , v]) => [k, v])));
  const [works, setWorks] = useState(true);
  const [on, setOn] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    setNative(isAndroidApp());
    const saved = readSaved();
    if (!saved) return;
    setOn(saved.on);
    setWorks(saved.answers.workStart !== saved.answers.workEnd);
    setValues((old) => ({ ...old, ...Object.fromEntries(Object.entries(saved.answers).map(([k, m]) => [k, toText(m)])) }));
  }, []);

  async function save(event: FormEvent) {
    event.preventDefault();
    const answers = Object.fromEntries(questions.map(([k]) => [k, toMinutes(values[k])])) as DayAnswers;
    if (!works) answers.workStart = answers.workEnd = 0;
    try {
      const result = await turnOn(routine, answers);
      setOn(result === 'set' ? true : on);
      setMessage(result === 'set' ? 'Reminders are on. My Helper will choose the times.'
        : result === 'denied' ? 'Notifications are off. Allow them for My Helper in your phone settings.'
        : 'There is no free time outside work and sleep. Check your answers.');
    } catch {
      setMessage('Reminders could not be turned on.');
    }
  }

  if (native === null) return null;
  if (!native) return <p className="note">Reminders need the Android app.</p>;

  return (
    <form onSubmit={save}>
      <p>Tell us about a usual day. My Helper will choose when to remind you.</p>
      <label className="field"><input type="checkbox" checked={!works} onChange={(e) => setWorks(!e.target.checked)} /> I do not work</label>
      {questions.filter(([k]) => works || !k.startsWith('work')).map(([key, question]) => (
        <label className="field" key={key}>{question}
          <input className="time" type="time" required value={values[key]}
            onChange={(e) => setValues({ ...values, [key]: e.target.value })} />
        </label>
      ))}
      <button className="button" type="submit">{on ? 'Save my answers' : 'Turn on reminders'}</button>
      <div aria-live="polite">{message && <p className="note">{message}</p>}</div>
      {on && (
        <>
          <button type="button" className="button secondary" onClick={() => {
            sendTest(routine).then((ok) => setMessage(ok ? 'A test reminder will arrive in about 1 minute.' : 'Notifications are off.'))
              .catch(() => setMessage('The test could not be sent.'));
          }}>Send a test reminder</button>
          <button type="button" className="button secondary" onClick={() => {
            turnOff().then(() => { setOn(false); setMessage('Reminders are off.'); })
              .catch(() => setMessage('Reminders could not be turned off.'));
          }}>Turn off reminders</button>
        </>
      )}
      <Link className="button secondary" href="/app/">{on ? 'Done' : 'Not now'}</Link>
    </form>
  );
}
