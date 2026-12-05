import { Check, Download } from 'lucide-react';
import Link from 'next/link';
import { TAGLINE, Wordmark } from '../components/Wordmark';
import { apk } from '../shared/release';
import { authConfigured } from '../shared/supabase';

// A drawing of the daily tasks screen, with made-up tasks.
const DAY = [
  ['06:00', 'Fajr prayer and Quran', 'done'],
  ['08:30', 'Nashta and medicine', 'done'],
  ['13:30', 'Zuhr prayer and lunch', 'next'],
  ['17:00', 'Evening walk and chai', ''],
] as const;

export default function FrontPage() {
  return (
    <div className="front-page">
      <div className="front-intro">
        <Wordmark as="h1" />
        <p className="front-tagline">{TAGLINE}</p>
        <Link className="button" href={authConfigured ? '/login/' : '/app/'}>Get started</Link>

        <section className="get-app" aria-labelledby="get-app">
          <h2 id="get-app">Get the My Helper app</h2>
          {apk ? (
            <>
              <a className="button" href={apk.href} download><Download aria-hidden="true" />Download for Android</a>
              <ol>
                <li>Open the downloaded file <span>my-helper.apk</span>.</li>
                <li>If asked, allow your browser to install apps, then tap Install.</li>
                <li>Open My Helper and set it up with your family.</li>
              </ol>
              <p>Version {apk.version}. If an older My Helper is on the phone, remove it first.</p>
            </>
          ) : (
            <p>The Android app is not available to download yet.</p>
          )}
        </section>
      </div>

      <div className="panels">
        <section className="panel primary">
          <h2>Every day, <b>one clear</b> <b>next step</b></h2>
          <p>Family, daily tasks, your things, the way home and your papers, in one place.</p>
        </section>

        <section className="panel soft" aria-label="Example of the daily tasks screen">
          <div className="panel-head"><h3>Ayesha’s day</h3><span>Example</span></div>
          <ul className="day">
            {DAY.map(([time, title, state]) => (
              <li key={time} className={state || undefined}>
                <time>{time}</time>{title}
                {state === 'done' && <Check aria-label="Done" />}
                {state === 'next' && <em>Next</em>}
              </li>
            ))}
          </ul>
        </section>

        <section className="panel plain">
          <h2>One tap, <b>family.</b></h2>
          <p>A picture, a memory and a call button for each person.</p>
          <img src="/media/family.svg" alt="" />
        </section>
      </div>
    </div>
  );
}
