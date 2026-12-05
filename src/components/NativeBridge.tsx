'use client';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { readMyData } from '../core/myData';
import { isAndroidApp, onReminderTap, reschedule } from '../notifications/schedule';
import { dataKey, signedOut } from '../shared/account';

/** Inside the Android app: skip the download page, keep reminders topped up and handle taps. */
export function NativeBridge() {
  const router = useRouter();
  const path = usePathname();

  useEffect(() => {
    if (!isAndroidApp()) return;
    // Also replaces any reminders left by earlier versions.
    if (!signedOut()) reschedule(readMyData(localStorage.getItem(dataKey())), false).catch(() => {});
    return onReminderTap(() => router.push('/app/'));
  }, [router]);

  useEffect(() => {
    if (isAndroidApp() && path === '/') router.replace('/app/');
  }, [path, router]);

  return null;
}
