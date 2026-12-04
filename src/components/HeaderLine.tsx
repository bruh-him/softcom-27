'use client';
import { useEffect, useState } from 'react';
import { profile } from '../shared/fixtures';

/** A still greeting that says who and when. No moving or changing text to chase. */
export function HeaderLine() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const timer = setInterval(tick, 60_000);
    return () => clearInterval(timer);
  }, []);

  const part = !now ? 'day' : now.getHours() < 12 ? 'morning' : now.getHours() < 17 ? 'afternoon' : 'evening';
  return (
    <header className="greeting">
      <h1>Good {part}, {profile.firstName}</h1>
      <p>{now ? `Today is ${now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}` : ' '}</p>
    </header>
  );
}
