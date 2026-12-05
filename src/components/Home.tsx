'use client';
import { File, House, Check, Navigation, Phone, Settings, Users } from 'lucide-react';
import Link from 'next/link';
import QRCode from 'qrcode';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { directionsLink, telLink } from '../core/myData';
import { OPEN_EVENT, takeRequestedScreen } from '../notifications/schedule';
import { listDocuments, type Doc } from '../shared/documents';
import { memory } from '../shared/fixtures';
import { useMyData } from '../shared/useMyData';
import { Panel } from './Panel';

// A fixed public address, so the code also works when shown inside the Android app.
const ID_PAGE = 'https://softcom-27.vercel.app/id/';

type Open = 'documents' | 'family' | 'habits' | 'places' | 'home' | 'code' | null;

const count = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

function Tile({ art, title, detail, onClick }: { art: ReactNode; title: string; detail: string; onClick: () => void }) {
  return (
    <button type="button" className="tile" onClick={onClick}>
      {art}
      <strong>{title}</strong>
      <span>{detail}</span>
    </button>
  );
}

// My things: a key with its tag, in the same line style as the other icons.
function ThingsIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="8" cy="8" r="5.5" />
      <circle cx="7" cy="7" r="1" fill="currentColor" />
      <path d="M12 12l8.5 8.5M17 17l2.5-2.5M14.5 14.5l2-2" />
      <path d="M5 13l-2 4.5a1.5 1.5 0 00.8 2l2 .9a1.5 1.5 0 002-.8l1.8-4" />
    </svg>
  );
}

function Empty({ art, text }: { art: ReactNode; text: string }) {
  return (
    <div className="empty">
      {art}
      <p>{text}</p>
      <Link className="button" href="/app/setup/">Open setup</Link>
    </div>
  );
}

export function Home() {
  const { data, loaded } = useMyData();
  const [open, setOpen] = useState<Open>(null);
  const [now, setNow] = useState<Date | null>(null);
  const [qr, setQr] = useState('');
  const [docs, setDocs] = useState<Doc[] | null>(null);
  const [zoom, setZoom] = useState(15);
  const [flipped, setFlipped] = useState(false);
  const swipeFrom = useRef<number | null>(null);
  const swiped = useRef(false);
  const close = () => setOpen(null);
  const contact = data.family.find((p) => telLink(p.phone));
  const contactKey = contact ? `${contact.name}|${contact.relationship}|${contact.phone}` : '';
  const directions = directionsLink(data.home);
  // Maps rarely know house and street numbers, so the map looks for the neighbourhood.
  const area = data.home.replace(/^(s*(house|street)[^,]*,)+/i, '').trim() || data.home;

  const habits = [...data.habits].sort((a, b) => a.time.localeCompare(b.time));
  const time = now ? now.toTimeString().slice(0, 5) : '';
  const next = habits.find((h) => h.time >= time);
  const hour = now?.getHours() ?? 9;
  const greeting = `Good ${hour < 12 ? 'morning' : hour < 17 ? 'afternoon' : 'evening'}`;

  // The family picture turns over to the help code every 5 seconds. It stays still while a
  // screen is open, and for people who have asked their device for less movement.
  useEffect(() => {
    if (open || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setTimeout(() => setFlipped((f) => !f), 5000);
    return () => clearTimeout(timer);
  }, [open, flipped]);

  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const show = () => { const wanted = takeRequestedScreen(); if (wanted) setOpen(wanted); };
    show();
    window.addEventListener(OPEN_EVENT, show);
    return () => window.removeEventListener(OPEN_EVENT, show);
  }, []);

  useEffect(() => {
    if (!contactKey) { setQr(''); return; }
    const [name, relationship, phone] = contactKey.split('|');
    // The details sit after "#", which browsers do not send to the server. The home address is never included.
    const details = new URLSearchParams({ n: data.name, c: `${name} (${relationship})`, p: phone });
    QRCode.toDataURL(`${ID_PAGE}#${details}`, { width: 480, margin: 2 }).then(setQr).catch(() => setQr(''));
  }, [data.name, contactKey]);

  useEffect(() => {
    if (open === 'documents') listDocuments().then(setDocs).catch(() => setDocs([]));
  }, [open]);

  return (
    <div className="home">
      <header className="top">
        <div>
          <p>{now?.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }) ?? ' '}</p>
          <h1>{greeting}{loaded && data.name ? `, ${data.name}` : ''}</h1>
        </div>
        <Link className="icon-button" href="/app/setup/" aria-label="Setup"><Settings aria-hidden="true" /></Link>
      </header>

      <button
        type="button"
        className={`orb${flipped ? ' flipped' : ''}`}
        onPointerDown={(e) => { swipeFrom.current = e.clientX; swiped.current = false; }}
        onPointerUp={(e) => {
          if (swipeFrom.current !== null && Math.abs(e.clientX - swipeFrom.current) > 40) { swiped.current = true; setFlipped((f) => !f); }
          swipeFrom.current = null;
        }}
        onClick={() => { if (!swiped.current) setOpen(flipped ? 'code' : 'family'); swiped.current = false; }}
      >
        <span className="faces">
          <span className="face" aria-hidden={flipped}>
            <img src="/media/user.svg" alt="" draggable={false} />
            <strong>My family</strong>
            <span>Memories and calls</span>
          </span>
          <span className="face back" aria-hidden={!flipped}>
            {qr ? <img src={qr} alt="" draggable={false} /> : <span>Add a family phone number to make your code.</span>}
            <strong>My help code</strong>
            <span>Someone can scan it to call family</span>
          </span>
        </span>
      </button>
      <button type="button" className="turn" onClick={() => setFlipped((f) => !f)}>
        {flipped ? 'Show my family' : 'Show my help code'}
      </button>

      <div className="tiles">
        <Tile art={<span className="chip blue"><Check aria-hidden="true" /></span>} title="Daily tasks" detail={next ? `Next ${next.time}, ${next.title}` : habits.length ? 'No more today' : 'None yet'} onClick={() => setOpen('habits')} />
        <Tile art={<span className="chip teal"><ThingsIcon /></span>} title="My things" detail={data.places.length ? `${count(data.places.length, 'thing')} saved` : 'Find where it is'} onClick={() => setOpen('places')} />
        <Tile art={<span className="chip red"><House aria-hidden="true" /></span>} title="Take me home" detail="Directions" onClick={() => setOpen('home')} />
        <Tile art={<span className="chip violet"><File aria-hidden="true" /></span>} title="Documents" detail="Your vault" onClick={() => setOpen('documents')} />
      </div>

      {open === 'family' && (
        <Panel title="My family" onClose={close}>
          {data.family.length === 0 && <Empty art={<span className="chip blue"><Users aria-hidden="true" /></span>} text="No family added yet." />}
          {data.family.map((p, i) => {
            const link = telLink(p.phone);
            const picture = p.photo || (p.name === memory.person ? memory.photoSrc : '');
            return (
              <article className="item" key={i}>
                {picture && <img src={picture} alt={`A picture with ${p.name}`} />}
                <div className="person-head">
                  <span className="initial" aria-hidden="true">{p.name.charAt(0)}</span>
                  <h3>This is {p.name}, {p.relationship}.</h3>
                </div>
                {p.story && <p>{p.story}</p>}
                {link ? <a className="button" href={link}><Phone aria-hidden="true" />Call {p.name}</a> : <p className="muted">No phone number yet.</p>}
              </article>
            );
          })}
        </Panel>
      )}
      {open === 'habits' && (
        <Panel title="Daily tasks" onClose={close}>
          {habits.length === 0 && <Empty art={<span className="chip blue"><Check aria-hidden="true" /></span>} text="No daily tasks yet." />}
          {habits.map((h, i) => (
            <article className={`item task${h === next ? ' next' : ''}`} key={i}>
              <time>{h.time}</time>
              <div><h3>{h.title}</h3>{h.steps && <p>{h.steps}</p>}</div>
            </article>
          ))}
          {habits.length > 0 && <p className="muted">Not sure if you already did it? Ask your family first, especially for medicine.</p>}
        </Panel>
      )}
      {open === 'places' && (
        <Panel title="My things" onClose={close}>
          {data.places.length === 0 && <Empty art={<span className="chip teal"><ThingsIcon /></span>} text="No things saved yet." />}
          {data.places.map((p, i) => (
            <article className="item thing" key={i}>
              {p.photo && <img src={p.photo} alt={p.label} />}
              <div><h3>{p.label}</h3>{p.note && <p>{p.note}</p>}</div>
            </article>
          ))}
        </Panel>
      )}
      {open === 'home' && (
        <Panel title="Take me home" onClose={close}>
          {directions ? (
            <>
              <p><strong>{data.home}</strong></p>
              {/* Needs internet. The saved address, not the phone's location, is sent to Google. */}
              <iframe className="map" title="Map of home" loading="lazy" referrerPolicy="no-referrer" src={`https://maps.google.com/maps?q=${encodeURIComponent(area)}&z=${zoom}&output=embed`} />
              <div className="zoom">
                <button type="button" className="button secondary" disabled={zoom <= 11} onClick={() => setZoom(zoom - 2)}>Zoom out</button>
                <button type="button" className="button secondary" disabled={zoom >= 19} onClick={() => setZoom(zoom + 2)}>Zoom in</button>
              </div>
              <a className="button" href={directions} target="_blank" rel="noreferrer"><Navigation aria-hidden="true" />Show the way</a>
              <p className="muted">The map needs internet.</p>
            </>
          ) : <Empty art={<span className="chip red"><House aria-hidden="true" /></span>} text="No home address saved yet." />}
          {contact && <a className="button secondary" href={telLink(contact.phone)!}><Phone aria-hidden="true" />Call {contact.name}</a>}
        </Panel>
      )}
      {open === 'documents' && (
        <Panel title="Documents" onClose={close}>
          {docs === null && <p>Opening…</p>}
          {docs?.length === 0 && <Empty art={<span className="chip violet"><File aria-hidden="true" /></span>} text="No documents yet." />}
          {docs?.map((d) => (
            <article className="item" key={d.id}><h3>{d.label}</h3><img src={d.image} alt={d.label} /></article>
          ))}
        </Panel>
      )}
      {open === 'code' && (
        <Panel title="My help code" onClose={close}>
          {qr ? (
            <>
              <img src={qr} alt="QR code with my name and family contact" />
              <p className="muted">Anyone who scans this sees your first name and your family contact.</p>
            </>
          ) : <Empty art={<span className="chip blue"><Users aria-hidden="true" /></span>} text="Add a family phone number to make your code." />}
        </Panel>
      )}
    </div>
  );
}
