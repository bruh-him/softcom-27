'use client';
import { useEffect, useState } from 'react';
import { cancelReminders, isAndroidApp } from '../notifications/schedule';
import { authConfigured, supabase } from '../shared/supabase';

/** Who is signed in, with a way out. */
export function Account() {
  const [email, setEmail] = useState('');

  useEffect(() => {
    if (authConfigured) void supabase().auth.getSession().then(({ data }) => setEmail(data.session?.user.email ?? ''));
  }, []);
  if (!email) return null;

  async function leave() {
    if (isAndroidApp()) await cancelReminders().catch(() => {});
    await supabase().auth.signOut({ scope: 'local' });
  }

  return (
    <section className="account">
      <p>Signed in as <strong>{email}</strong></p>
      <button type="button" className="button secondary" onClick={leave}>Sign out</button>
    </section>
  );
}
