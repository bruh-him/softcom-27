'use client';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import { currentAccount, forgetAccount, rememberAccount } from '../shared/account';
import { authConfigured, supabase } from '../shared/supabase';

/** Everything under /app/ needs a signed-in account. The device stays signed in, also offline. */
export function AuthGate({ children }: { children: ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<string | null | undefined>(undefined);
  const guarded = authConfigured && path.startsWith('/app');

  useEffect(() => {
    if (!authConfigured) return;
    const { data } = supabase().auth.onAuthStateChange((event, session) => {
      if (session) { rememberAccount(session.user.id); setUser(session.user.id); return; }
      // No session while offline means it could not be refreshed: stay in as the last account.
      const offline = event !== 'SIGNED_OUT' && !navigator.onLine;
      if (!offline) forgetAccount();
      setUser(offline ? currentAccount() : null);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (guarded && user === null) router.replace('/login/');
  }, [guarded, user, router]);

  if (guarded && !user) return <p className="muted" role="status">Opening…</p>;
  return <>{children}</>;
}
