'use client';
import { Fingerprint } from 'lucide-react';
import { useEffect, useState } from 'react';
import { authMessage } from '../core/account';
import { cancelReminders, isAndroidApp } from '../notifications/schedule';
import { fingerprintReady, savedFingerprint, turnOffAppFingerprint, turnOnAppFingerprint } from '../shared/fingerprint';
import { authConfigured, supabase } from '../shared/supabase';

/** Who is signed in, fingerprint sign-in, and a way out. */
export function Account() {
  const [email, setEmail] = useState('');
  const [touch, setTouch] = useState(false);
  const [native, setNative] = useState(false);
  const [on, setOn] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (authConfigured) void supabase().auth.getSession().then(({ data }) => setEmail(data.session?.user.email ?? ''));
  }, []);

  useEffect(() => {
    setNative(isAndroidApp());
    void fingerprintReady().then(setTouch);
  }, []);

  useEffect(() => { setOn(isAndroidApp() && savedFingerprint() === email); }, [email]);
  if (!email) return null;

  async function fingerprint() {
    setMessage('');
    try {
      if (!native) {
        const { error } = await supabase().auth.registerPasskey();
        if (error) throw error;
        setMessage('Done. Next time, choose Sign in with fingerprint.');
      } else if (on) {
        await turnOffAppFingerprint();
        setOn(false);
        setMessage('Fingerprint sign-in is off.');
      } else {
        await turnOnAppFingerprint();
        setOn(true);
        setMessage('Done. Next time, choose Sign in with fingerprint.');
      }
    } catch (error) {
      setMessage(authMessage((error as { code?: string }).code));
    }
  }

  async function leave() {
    // Signing out cancels the saved token, so the fingerprint is switched off with it.
    if (isAndroidApp()) {
      await cancelReminders().catch(() => {});
      await turnOffAppFingerprint();
    }
    await supabase().auth.signOut({ scope: 'local' });
  }

  return (
    <section className="account">
      <p>Signed in as <strong>{email}</strong></p>
      {touch && (
        <button type="button" className="button" onClick={fingerprint}>
          <Fingerprint aria-hidden="true" />
          {!native ? 'Add fingerprint sign-in' : on ? 'Turn off fingerprint sign-in' : 'Turn on fingerprint sign-in'}
        </button>
      )}
      <p role="status">{message}</p>
      <button type="button" className="button secondary" onClick={leave}>Sign out</button>
      {native && on && <p className="muted">Sign out also turns fingerprint sign-in off.</p>}
    </section>
  );
}
