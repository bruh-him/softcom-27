'use client';
import { useEffect, useState } from 'react';

type Details = { name: string; contact: string; phone: string };

/** What a helper sees after scanning the QR code. Nothing is stored or sent. */
export default function IdPage() {
  const [details, setDetails] = useState<Details | null>(null);

  useEffect(() => {
    const read = () => {
      const q = new URLSearchParams(window.location.hash.slice(1));
      const name = (q.get('n') ?? '').slice(0, 40);
      const contact = (q.get('c') ?? '').slice(0, 60);
      const phone = (q.get('p') ?? '').replace(/[^\d+ ]/g, '').slice(0, 20);
      // The name may not be filled in yet; the number alone is enough to help.
      setDetails(phone ? { name, contact, phone } : null);
    };
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, []);

  if (!details) return <><h1>My Helper</h1><p>This code has no details to show.</p></>;
  return (
    <>
      <h1>{details.name ? `Hello, my name is ${details.name}.` : 'Hello.'}</h1>
      <p>I may need help. Please contact {details.contact || 'my family'}.</p>
      <a className="button" href={`tel:${details.phone.replace(/ /g, '')}`}>Call {details.phone}</a>
      <p className="muted">Demo with a made-up person and number.</p>
    </>
  );
}
