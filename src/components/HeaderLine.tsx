'use client';
import { useEffect, useState } from 'react';
import { profile } from '../shared/fixtures';

/** The header from the sketch: short lines that say what is happening, one at a time. */
export function HeaderLine() {
  const [lines, setLines] = useState([`Hello, ${profile.firstName}`]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const build = () => {
      const now = new Date();
      const part = now.getHours() < 12 ? 'morning' : now.getHours() < 17 ? 'afternoon' : 'evening';
      setLines([
        `Good ${part}, ${profile.firstName}`,
        `Today is ${now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}`,
        'You can take your time',
        'One thing at a time',
      ]);
    };
    build();
    const timer = setInterval(() => { build(); setIndex((i) => i + 1); }, 8000);
    return () => clearInterval(timer);
  }, []);

  const line = lines[index % lines.length];
  return <p className="headline"><span key={line}>{line}</span></p>;
}
