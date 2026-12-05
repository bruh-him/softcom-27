import { HeartHandshake } from 'lucide-react';

/** The large mark and name on the front page and the sign-in page. */
export function Wordmark({ as: Tag = 'p' }: { as?: 'h1' | 'p' }) {
  return (
    <Tag className="wordmark">
      <span className="wordmark-mark"><HeartHandshake aria-hidden="true" /></span>
      My Helper
    </Tag>
  );
}

export const TAGLINE = 'See what to do next, find your things, and call family with one tap.';
