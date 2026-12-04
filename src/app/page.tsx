import { Download } from 'lucide-react';
import Link from 'next/link';
import { FamilyArt } from '../components/Art';
import { apk } from '../shared/release';

export default function DownloadPage() {
  return (
    <div className="landing">
      <FamilyArt className="feature-art" />
      <h1>My Helper</h1>
      <p>Family memories, daily tasks, your things and the way home.</p>
      {apk ? (
        <>
          <a className="button" href={apk.href} download><Download aria-hidden="true" />Get the Android app</a>
          <p className="muted">
            Version {apk.version} (APK). Android will ask you to allow installing from outside the Play Store.
            If an older My Helper is installed, remove it first.
          </p>
        </>
      ) : (
        <p className="muted">The Android app is not available to download yet.</p>
      )}
      <p><Link className="back" href="/app/">Preview in the browser</Link></p>
      <p className="muted">This demo uses made-up people and pictures.</p>
    </div>
  );
}
