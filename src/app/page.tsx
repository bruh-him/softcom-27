import Link from 'next/link';
import { apk } from '../shared/release';

export default function DownloadPage() {
  return (
    <>
      <h1>My Helper</h1>
      <p>A familiar memory and one next step for today. This demo uses made-up people and pictures.</p>

      <h2>For Android phones</h2>
      {apk ? (
        <>
          <a className="button" href={apk.href} download>Get the Android app</a>
          <p>Includes daily reminders.</p>
          <p className="note">
            Version {apk.version} (APK). Android will ask you to allow installing an app from outside the Play Store.
            If an older My Helper is installed, remove it first.
          </p>
        </>
      ) : (
        <p className="note">The Android app is not available to download yet.</p>
      )}

      <p><Link className="back" href="/app/">Preview in the browser (no reminders)</Link></p>
    </>
  );
}
