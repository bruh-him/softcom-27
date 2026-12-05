'use client';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { readMyData } from '../core/myData';
import { isAndroidApp, onReminderTap, reschedule } from '../notifications/schedule';
import { DATA_KEY } from '../shared/useMyData';

/** Inside the Android app: hide the download box, keep reminders topped up and handle taps. */
export function NativeBridge() {
  const router = useRouter();
  const path = usePathname();

  useEffect(() => {
    if (!isAndroidApp()) return;
    // Also replaces any reminders left by earlier versions.
    reschedule(readMyData(localStorage.getItem(DATA_KEY)), false).catch(() => {});
    return onReminderTap(() => router.push('/app/'));
  }, [router]);

  useEffect(() => {
    if (!isAndroidApp()) return;
    document.documentElement.classList.add('native');
    if (path === '/') router.replace('/app/');
  }, [path, router]);

  return null;
}
