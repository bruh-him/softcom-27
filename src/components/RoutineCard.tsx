'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { isAndroidApp, stopForToday } from '../notifications/reminders';
import { completeRoutine, isRoutineDone, readRoutineState } from '../core/routine';
import type { RoutineState } from '../shared/contracts';
import { routines } from '../shared/fixtures';

const KEY = 'my-helper.routine-state';

function today(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function RoutineCard({ compact = false }: { compact?: boolean }) {
  const routine = routines[0];
  const [state, setState] = useState<RoutineState | null>(null);
  const [date, setDate] = useState('');
  const [storageFailed, setStorageFailed] = useState(false);

  useEffect(() => {
    let raw: string | null = null;
    try { raw = localStorage.getItem(KEY); } catch { setStorageFailed(true); }
    setState(readRoutineState(raw));
    setDate(today());
    // A screen left open overnight must show the new day.
    const refresh = () => setDate(today());
    const timer = setInterval(refresh, 60_000);
    document.addEventListener('visibilitychange', refresh);
    return () => { clearInterval(timer); document.removeEventListener('visibilitychange', refresh); };
  }, []);

  function markDone() {
    if (!state) return;
    const now = today();
    const result = completeRoutine(state, routines, routine.id, now);
    if (!result.ok) return;
    setDate(now);
    setState(result.state);
    if (isAndroidApp()) stopForToday(now).catch(() => {});
    try { localStorage.setItem(KEY, JSON.stringify(result.state)); } catch { setStorageFailed(true); }
  }

  const done = state !== null && isRoutineDone(state, routine.id, date);

  return (
    <>
      {compact ? <h3>{routine.label}</h3> : <h1>{routine.label}</h1>}
      <p>{routine.instruction}</p>
      <div aria-live="polite">
        {done ? <p><strong>Done for today.</strong></p> : (
          <button className="button" onClick={markDone} disabled={!state}>I have done this</button>
        )}
        {storageFailed && <p className="note">This device cannot save. Your tick will reset when you leave this screen.</p>}
      </div>
      {!compact && <Link className="button secondary" href="/app/memories/">See the memory</Link>}
    </>
  );
}
