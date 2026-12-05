'use client';
import { Fingerprint, HeartHandshake } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState, type FormEvent } from 'react';
import { authMessage } from '../core/account';
import { isAndroidApp } from '../notifications/schedule';
import { fingerprintReady, savedFingerprint, signInWithAppFingerprint } from '../shared/fingerprint';
import { authConfigured, supabase } from '../shared/supabase';

type Mode = 'in' | 'new' | 'reset';
const TITLES: Record<Mode, [string, string]> = {
  in: ['Sign in', 'Sign in'],
  new: ['Create your account', 'Create account'],
  reset: ['Choose a new password', 'Save new password'],
};

/** Supabase reports failures as a value, not by throwing. */
const check = ({ error }: { error: unknown }) => { if (error) throw error; };

export function Login() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [mode, setMode] = useState<Mode>('in');
  const [native, setNative] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [touch, setTouch] = useState(false);
  const home = () => `${window.location.origin}/login/`;

  async function run(action: () => Promise<string | void>) {
    if (!authConfigured) { setMessage('Sign-in is not set up yet.'); return; }
    setBusy(true);
    setMessage('');
    try {
      setMessage((await action()) || '');
    } catch (error) {
      setMessage(authMessage((error as { code?: string }).code));
    }
    setBusy(false);
  }

  useEffect(() => {
    setNative(isAndroidApp());
    // In the app the button appears once fingerprint sign-in was turned on in Setup.
    void fingerprintReady().then((ready) => setTouch(ready && (!isAndroidApp() || Boolean(savedFingerprint()))));
    const query = new URLSearchParams(window.location.search);
    // A used or expired link, or a cancelled Google window, comes back with an error in the address.
    if (query.get('error')) setMessage(authMessage(query.get('error_code')));
    if (!authConfigured) return;
    // AuthGate opens the app once the sign-in is ready.
    if (query.has('reset')) setMode('reset');
  }, []);

  function submit(event: FormEvent) {
    event.preventDefault();
    void run(async () => {
      const auth = supabase().auth;
      if (mode === 'reset') {
        check(await auth.updateUser({ password }));
        router.replace('/app/');
      } else if (mode === 'new') {
        const result = await auth.signUp({ email, password, options: { emailRedirectTo: home() } });
        check(result);
        if (!result.data.session) return 'Check your email to confirm the account, then sign in.';
      } else {
        check(await auth.signInWithPassword({ email, password }));
      }
    });
  }

  function sendLink() {
    if (!email) { setMessage('Type your email first.'); return; }
    void run(async () => {
      check(await supabase().auth.signInWithOtp({ email, options: { emailRedirectTo: home() } }));
      return 'Check your email and open the link on this device.';
    });
  }

  function forgot() {
    if (!email) { setMessage('Type your email first.'); return; }
    void run(async () => {
      check(await supabase().auth.resetPasswordForEmail(email, { redirectTo: `${home()}?reset=1` }));
      return 'If that email has an account, a reset link is on its way.';
    });
  }

  const google = () => run(async () => {
    check(await supabase().auth.signInWithOAuth({ provider: 'google', options: { redirectTo: home() } }));
  });

  const fingerprint = () => run(async () => {
    if (native) await signInWithAppFingerprint();
    else check(await supabase().auth.signInWithPasskey());
  });

  const [title, action] = TITLES[mode];

  return (
    <div className="login">
      <HeartHandshake className="login-mark" aria-hidden="true" />
      <h1>{title}</h1>
      <p className="muted">Closing the app signs you out.</p>

      <form onSubmit={submit}>
        {mode !== 'reset' && (
          <>
            <label className="sr-only" htmlFor="email">Email</label>
            <input id="email" type="email" placeholder="Email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </>
        )}
        <div className="password">
          <label className="sr-only" htmlFor="password">Password</label>
          <input id="password" type={show ? 'text' : 'password'} placeholder={mode === 'reset' ? 'New password' : 'Password'} autoComplete={mode === 'in' ? 'current-password' : 'new-password'} minLength={6} required value={password} onChange={(e) => setPassword(e.target.value)} />
          <button type="button" onClick={() => setShow(!show)} aria-pressed={show}>{show ? 'Hide' : 'Show'}</button>
        </div>
        <button type="submit" className="button" disabled={busy}>{action}</button>
      </form>

      {touch && mode === 'in' && (
        <button type="button" className="button outline" disabled={busy} onClick={fingerprint}><Fingerprint aria-hidden="true" />Sign in with fingerprint</button>
      )}

      <p className="login-status" role="status">{message}</p>

      {/* Google blocks its sign-in inside app web views, and an emailed link opens in the browser. */}
      {!native && mode !== 'reset' && (
        <>
          <p className="or"><span>or</span></p>
          <button type="button" className="button google" disabled={busy} onClick={google}>Continue with Google</button>
        </>
      )}

      {mode === 'new' && (
        <p className="login-more">
          <button type="button" onClick={() => { setMode('in'); setMessage(''); }}>I already have an account</button>
        </p>
      )}
      {mode === 'in' && (
        <details className="login-options">
          <summary>More options</summary>
          <p className="login-more">
            <button type="button" onClick={() => { setMode('new'); setMessage(''); }}>Create an account</button>
            <button type="button" disabled={busy} onClick={forgot}>Forgot password?</button>
            {!native && <button type="button" disabled={busy} onClick={sendLink}>Email me a sign-in link</button>}
          </p>
        </details>
      )}

      {!authConfigured && <p className="muted">Sign-in is not set up yet. <Link href="/app/">Open My Helper</Link></p>}
      <p className="login-privacy"><Link href="/privacy/">Privacy policy</Link></p>
    </div>
  );
}
