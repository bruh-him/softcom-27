'use client';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import { isDemoAccount } from '../core/account';
import { readMyData, type MyData } from '../core/myData';
import { isAndroidApp, reschedule } from '../notifications/schedule';
import { currentAccount, dataKey, forgetAccount, rememberAccount } from '../shared/account';
import { ayeshaData } from '../shared/ayesha';
import { keepFingerprint } from '../shared/fingerprint';
import { authConfigured, supabase } from '../shared/supabase';

const EMPTY: MyData = { version: 1, name: '', home: '', family: [], places: [], habits: [] };

/** A first sign-in on this device starts with the demo for Ayesha, and empty for anyone else. */
async function prepare(demo: boolean) {
  const key = dataKey();
  if (localStorage.getItem(key) === null) localStorage.setItem(key, JSON.stringify(demo ? await ayeshaData() : EMPTY));
  if (isAndroidApp()) await reschedule(readMyData(localStorage.getItem(key)), false);
}

/** Everything under /app/ needs a signed-in account. Closing the app or website signs out. */
export function AuthGate({ children }: { children: ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<string | null | undefined>(undefined);
  const guarded = authConfigured && path.startsWith('/app');

  useEffect(() => {
    if (!authConfigured) return;
    const { data } = supabase().auth.onAuthStateChange((event, session) => {
      if (session) {
        const { id, email, user_metadata } = session.user;
        const demo = isDemoAccount(email, user_metadata?.full_name);
        rememberAccount(id, !demo);
        keepFingerprint(session);
        void prepare(demo).catch(() => {}).then(() => setUser(id));
        return;
      }
      // No session while offline means it could not be refreshed: stay in as the last account.
      const offline = event !== 'SIGNED_OUT' && !navigator.onLine;
      if (!offline) forgetAccount();
      setUser(offline ? currentAccount() : null);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    // Signed-out visitors see the Get started page; signed-in ones skip the sign-in page.
    if (guarded && user === null) router.replace('/');
    else if (user && path.startsWith('/login') && !window.location.search.includes('reset')) router.replace('/app/');
  }, [guarded, path, user, router]);

  if (guarded && !user) return <p className="muted" role="status">Opening…</p>;
  return <>{children}</>;
}
