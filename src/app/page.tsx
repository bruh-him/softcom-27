import Link from 'next/link';
import { InstallButton } from '../components/InstallButton';
import { apk } from '../shared/release';

export default function DownloadPage() {
  return (
    <>
      <h1>My Helper</h1>
      <p>A familiar memory and one next step for today. This demo uses made-up people and pictures.</p>

      <h2>Use it now</h2>
      <Link className="button" href="/app/">Open the app</Link>

      <h2>Install it</h2>
      <InstallButton />

      <h2>Android app</h2>
      {apk ? (
        <>
          <a className="button secondary" href={apk.href} download>Download APK (version {apk.version})</a>
          <p className="note">For Android only. Android will warn you about installing an app from outside the Play Store.</p>
        </>
      ) : (
        <p className="note">The Android app is not available to download yet.</p>
      )}
      <p className="note">Daily reminders need the Android app. The web version cannot remind you while it is closed.</p>
    </>
  );
}
