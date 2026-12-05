import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Login } from '../../components/Login';
import { TAGLINE, Wordmark } from '../../components/Wordmark';

export const metadata: Metadata = { title: 'Sign in | My Helper' };

export default function Page() {
  return (
    <div className="split">
      <div className="split-brand">
        <Wordmark />
        <p className="front-tagline">{TAGLINE}</p>
      </div>
      <div className="split-card">
        <Link className="back" href="/"><ArrowLeft aria-hidden="true" />Back</Link>
        <Login />
      </div>
    </div>
  );
}
