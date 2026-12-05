'use client';
import { HeartHandshake } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { AuthGate } from './AuthGate';

const LINKS = [['/app/', 'My day'], ['/app/setup/', 'Setup'], ['/privacy/', 'Privacy']] as const;

/** The website frame: a thin top strip and a footer link to the privacy policy. */
export function SiteChrome({ children }: { children: ReactNode }) {
  const path = usePathname();
  // Someone who scanned the help code gets the page on its own.
  const bare = path.startsWith('/id');
  // The front and sign-in pages show the strip on phones too, without the app's links.
  const front = path === '/' || path.startsWith('/login');
  return (
    <>
      {!bare && (
        <header className={front ? 'site-head front' : 'site-head'}>
          <Link className="brand" href="/"><HeartHandshake aria-hidden="true" />My Helper</Link>
          <span className="site-for">For older adults and families</span>
          {front ? <span className="site-year">2026</span> : (
            <nav aria-label="Site">
              {LINKS.map(([href, label]) => (
                <Link key={href} href={href} aria-current={path === href ? 'page' : undefined}>{label}</Link>
              ))}
            </nav>
          )}
        </header>
      )}
      <main className={bare ? 'bare' : front ? 'wide' : undefined}><AuthGate>{children}</AuthGate></main>
      {!bare && !path.startsWith('/login') && <footer className="site-foot"><Link href="/privacy/">Privacy policy</Link></footer>}
    </>
  );
}
