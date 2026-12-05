import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Privacy policy | My Helper' };

export default function PrivacyPage() {
  return (
    <article className="doc">
      <h1>Privacy policy</h1>
      <p className="muted">Last updated 5 December 2026. My Helper is a student hackathon project, not a medical device or an emergency service.</p>

      <h2>What we collect when you sign in</h2>
      <p>Sign-in is handled by Supabase, on servers in Singapore. It stores your email address, a user ID, how and when you signed in and, if you use Google, your name and profile picture link. Passwords are stored by Supabase only in scrambled (hashed) form; My Helper never keeps them. Supabase may record technical details such as your IP address to protect accounts.</p>

      <h2>Fingerprint sign-in</h2>
      <p>It is optional. Your phone or computer checks the fingerprint itself; My Helper and Supabase never receive it. On the website, Supabase stores a public key for your device (a passkey). In the Android app, a sign-in token, not your password, is kept on the phone, encrypted by the phone. Turn it off in Setup in the app, or ask us to delete a website passkey.</p>
      <p>Anyone whose fingerprint, face or screen lock opens the phone or computer may be able to use it.</p>

      <h2>What stays on your device</h2>
      <ul>
        <li>Names, relationships, phone numbers, memories and pictures of family.</li>
        <li>Daily tasks, your things and where they are kept, and the home address.</li>
        <li>Document pictures, which are encrypted on the device.</li>
      </ul>
      <p>Closing the app or the website signs you out. The details below stay on the device until you remove them.</p>
      <p>These are not uploaded to us or to Supabase, and they do not move to another device when you sign in there. Apart from the document pictures, they are not encrypted. Anyone who can use your unlocked, signed-in app can see them.</p>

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
      <p>Details on the device stay until you remove them in Setup or clear the site or app data. Your sign-in account stays until you ask for it to be deleted, using the contact below. Do not put personal details in a public message; we will arrange a private way to confirm which account is yours. Deleting the account does not remove what is stored on your devices, so clear that as described above.</p>

      <h2>Family members and consent</h2>
      <p>Only add details, pictures and documents with the agreement of the person they belong to, or of someone allowed to decide for them.</p>

      <h2>Questions</h2>
      <p>Open an issue on the <a href="https://github.com/bruh-him/softcom-27/issues">project page on GitHub</a>. Issues are public, so do not include personal details.</p>
      <p><Link className="back" href="/login/">Back to sign in</Link></p>
    </article>
  );
}
