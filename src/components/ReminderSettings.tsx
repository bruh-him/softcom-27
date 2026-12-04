'use client';
import { useEffect, useState } from 'react';
import { cancelReminder, getReminderTime, isAndroidApp, setReminder } from '../notifications/reminders';
import { routines } from '../shared/fixtures';

const pad = (n: number) => String(n).padStart(2, '0');

export function ReminderSettings() {
  const routine = routines[0];
  const [native, setNative] = useState<boolean | null>(null);
  const [time, setTime] = useState(`${pad(routine.hourLocal)}:${pad(routine.minuteLocal)}`);
  const [active, setActive] = useState<string | null>(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const isNative = isAndroidApp();
    setNative(isNative);
    if (!isNative) return;
    getReminderTime()
      .then((saved) => { if (saved) { setActive(saved); setTime(saved); } })
      .catch(() => setMessage('Could not read the reminder.'));
  }, []);

  if (native === null) return null;
  if (!native) return <p className="note">Daily reminders need the Android app.</p>;

  async function turnOn() {
    try {
      const result = await setReminder(routine, time);
      if (result === 'set') { setActive(time); setMessage(''); }
      else if (result === 'denied') setMessage('Notifications are off. Allow them for My Helper in your phone settings.');
      else setMessage('Choose a time first.');
    } catch {
      setMessage('The reminder could not be set.');
    }
  }

  async function turnOff() {
    try { await cancelReminder(); setActive(null); setMessage(''); }
    catch { setMessage('The reminder could not be turned off.'); }
  }

  return (
    <>
      <h2>Daily reminder</h2>
      <div aria-live="polite">
        <p>{active ? `On, every day at ${active}.` : 'Off.'}</p>
        {message && <p className="note">{message}</p>}
      </div>
      <label>Time <input className="time" type="time" value={time} onChange={(e) => setTime(e.target.value)} /></label>
      <button className="button" onClick={turnOn}>{active ? 'Change the reminder' : 'Turn on the reminder'}</button>
      {active && <button className="button secondary" onClick={turnOff}>Turn off the reminder</button>}
      <p className="note">Your phone may deliver it a few minutes late.</p>
    </>
  );
}
