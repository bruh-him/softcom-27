'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { isAndroidApp, readSaved } from '../notifications/reminders';

/** Android app only: start onboarding once, then leave a link to change it. */
export function SetupLink() {
  const router = useRouter();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!isAndroidApp()) return;
    setShow(true);
    try {
      if (!readSaved() && !sessionStorage.getItem('my-helper.setup-seen')) {
        sessionStorage.setItem('my-helper.setup-seen', '1');
        router.push('/app/setup/');
      }
    } catch { /* storage unavailable: the link is still there */ }
  }, [router]);

  return show ? <Link className="back" href="/app/setup/">Reminders</Link> : <Link className="back" href="/">Install and download</Link>;
}
