import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Privacy policy | My Helper' };

export default function PrivacyPage() {
  return (
    <article className="doc">
      <h1>Privacy policy</h1>
      <p className="muted">Last updated 5 December 2026. My Helper is a student hackathon project, not a medical device or an emergency service.</p>

      <h2>No account</h2>
      <p>There is no sign-in. We do not collect your name, email or password. The app opens with made-up details for a fictional person, Ayesha, which you can replace in Setup.</p>

      <h2>What stays on your device</h2>
      <ul>
        <li>Names, relationships, phone numbers, memories and pictures of family.</li>
        <li>Daily tasks, your things and where they are kept, and the home address.</li>
        <li>Document pictures, which are encrypted on the device.</li>
      </ul>
      <p>These are not uploaded to us and do not move to another device. Apart from the document pictures, they are not encrypted. Anyone who can use your unlocked phone or computer can see them.</p>

      <h2>What can leave the device</h2>
      <ul>
        <li><strong>Take me home:</strong> opening it shows a Google map, so the saved home address is sent to Google then, and again when you tap Show the way.</li>
        <li><strong>My help code:</strong> anyone who scans it sees your first name and one family contact with their number.</li>
        <li><strong>Calls:</strong> your phone places them as usual.</li>
        <li><strong>The website:</strong> it is hosted by Vercel, which keeps ordinary server logs such as IP address and time.</li>
      </ul>

      <h2>What we do not do</h2>
      <p>No location tracking, no microphone, no advertising and no analytics. We do not sell or share your details. Reminders are scheduled on the phone, and their text can show on a locked screen.</p>

      <h2>How long it is kept, and deleting it</h2>
      <p>Details on the device stay until you remove them in Setup or clear the site or app data.</p>

      <h2>Family members and consent</h2>
      <p>Only add details, pictures and documents with the agreement of the person they belong to, or of someone allowed to decide for them.</p>

      <h2>Questions</h2>
      <p>Open an issue on the <a href="https://github.com/bruh-him/softcom-27/issues">project page on GitHub</a>. Issues are public, so do not include personal details.</p>
      <p><Link className="back" href="/">Back to the start</Link></p>
    </article>
  );
}
