'use client';
import { ChevronDown, FileText, House, ListChecks, Search, Trash2, User, Users } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState, type ChangeEvent, type ReactNode } from 'react';
import { MAX_HABITS, MAX_PEOPLE, MAX_PLACES, type MyData } from '../core/myData';
import { isAndroidApp, reschedule } from '../notifications/schedule';
import { addDocument, listDocuments, removeDocument, type Doc } from '../shared/documents';
import { ayeshaData, ayeshaDocuments } from '../shared/ayesha';
import { authConfigured } from '../shared/supabase';
import { shrink } from '../shared/photo';
import { useMyData } from '../shared/useMyData';
import { Account } from './Account';

function Section({ icon, title, detail, open, children }: { icon: ReactNode; title: string; detail: string; open?: boolean; children: ReactNode }) {
  return (
    <details className="section" open={open}>
      <summary>{icon}<span>{title}</span><small>{detail}</small><ChevronDown aria-hidden="true" /></summary>
      <div className="section-body">{children}</div>
    </details>
  );
}

export function Setup() {
  const { data, loaded, save } = useMyData();
  const [message, setMessage] = useState('');
  const [native, setNative] = useState(false);
  const [docs, setDocs] = useState<Doc[]>([]);
  const [docLabel, setDocLabel] = useState('');
  const [confirmDemo, setConfirmDemo] = useState(false);

  const refresh = () => listDocuments().then(setDocs).catch(() => setMessage('Documents cannot be opened here.'));
  useEffect(() => { setNative(isAndroidApp()); void refresh(); }, []);

  function update(next: MyData) {
    setMessage(save(next) ? 'Saved on this phone.' : 'Could not save. Try fewer or smaller photos.');
  }
  function change<K extends 'family' | 'places' | 'habits'>(key: K, i: number, patch: Partial<MyData[K][number]>) {
    update({ ...data, [key]: data[key].map((row, n) => (n === i ? { ...row, ...patch } : row)) });
  }
  const remove = (key: 'family' | 'places' | 'habits', i: number) => update({ ...data, [key]: data[key].filter((_, n) => n !== i) });

  async function pick(event: ChangeEvent<HTMLInputElement>, use: (image: string) => void | Promise<void>, size?: number) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try { await use(await shrink(file, size)); } catch { setMessage('That photo could not be saved.'); }
  }

  // Two taps, because this replaces what the family entered.
  async function loadDemo() {
    if (!confirmDemo) { setConfirmDemo(true); return; }
    setConfirmDemo(false);
    try {
      update(await ayeshaData());
      const saved = new Set((await listDocuments()).map((d) => d.label));
      for (const doc of await ayeshaDocuments()) if (!saved.has(doc.label)) await addDocument(doc.label, doc.image);
      await refresh();
      setMessage('Demo for Ayesha loaded.');
    } catch { setMessage('The demo could not be loaded.'); }
  }

  async function turnOn() {
    try {
      setMessage((await reschedule(data, true)) === 'set' ? 'Reminders are on.' : 'Allow notifications for My Helper in phone settings.');
    } catch { setMessage('Reminders could not be turned on.'); }
  }

  if (!loaded) return null;
  // A blank name would be dropped on the next read, so new rows start with a placeholder.
  return (
    <div className="setup">
      <p className="muted">For a family member. These details stay on this device.</p>
      <Section icon={<User aria-hidden="true" />} title="Who uses this phone" detail={data.name} open>
      <label className="field">Name of the person using this phone
        <input value={data.name} onChange={(e) => update({ ...data, name: e.target.value })} />
      </label>
      </Section>

      <Section icon={<Users aria-hidden="true" />} title="Family" detail={`${data.family.length} of ${MAX_PEOPLE}`}>
      {data.family.map((p, i) => (
        <fieldset key={i}>
          <label className="field">Name<input value={p.name} onChange={(e) => change('family', i, { name: e.target.value })} /></label>
          <label className="field">Who they are<input value={p.relationship} onChange={(e) => change('family', i, { relationship: e.target.value })} /></label>
          <label className="field">Phone number<input type="tel" value={p.phone} onChange={(e) => change('family', i, { phone: e.target.value })} /></label>
          <label className="field">A memory together<input value={p.story} onChange={(e) => change('family', i, { story: e.target.value })} /></label>
          <label className="field">Picture together<input type="file" accept="image/*" onChange={(e) => pick(e, (photo) => change('family', i, { photo }))} /></label>
          {p.photo && <img className="thumb" src={p.photo} alt={`With ${p.name}`} />}
          <button type="button" className="remove" onClick={() => remove('family', i)}><Trash2 aria-hidden="true" />Remove this person</button>
        </fieldset>
      ))}
      {data.family.length < MAX_PEOPLE && (
        <button type="button" className="button secondary" onClick={() => update({ ...data, family: [...data.family, { name: 'New person', relationship: '', phone: '', story: '', photo: '' }] })}>Add a person</button>
      )}
      </Section>

      <Section icon={<ListChecks aria-hidden="true" />} title="Daily tasks" detail={`${data.habits.length} of ${MAX_HABITS}`}>
      {data.habits.map((h, i) => (
        <fieldset key={i}>
          <label className="field">Task<input value={h.title} onChange={(e) => change('habits', i, { title: e.target.value })} /></label>
          <label className="field">What to do<input value={h.steps} onChange={(e) => change('habits', i, { steps: e.target.value })} /></label>
          <label className="field">Time<input type="time" value={h.time} onChange={(e) => e.target.value && change('habits', i, { time: e.target.value })} /></label>
          <button type="button" className="remove" onClick={() => remove('habits', i)}><Trash2 aria-hidden="true" />Remove this task</button>
        </fieldset>
      ))}
      {data.habits.length < MAX_HABITS && (
        <button type="button" className="button secondary" onClick={() => update({ ...data, habits: [...data.habits, { title: 'New task', steps: '', time: '09:00' }] })}>Add a task</button>
      )}
      </Section>

      <Section icon={<Search aria-hidden="true" />} title="Things" detail={`${data.places.length} of ${MAX_PLACES}`}>
      {data.places.map((p, i) => (
        <fieldset key={i}>
          <label className="field">Thing<input value={p.label} onChange={(e) => change('places', i, { label: e.target.value })} /></label>
          <label className="field">Where it is<input value={p.note} onChange={(e) => change('places', i, { note: e.target.value })} /></label>
          <label className="field">Photo<input type="file" accept="image/*" onChange={(e) => pick(e, (photo) => change('places', i, { photo }))} /></label>
          {p.photo && <img className="thumb" src={p.photo} alt={p.label} />}
          <button type="button" className="remove" onClick={() => remove('places', i)}><Trash2 aria-hidden="true" />Remove this thing</button>
        </fieldset>
      ))}
      {data.places.length < MAX_PLACES && (
        <button type="button" className="button secondary" onClick={() => update({ ...data, places: [...data.places, { label: 'Keys', note: '', photo: '' }] })}>Add a thing</button>
      )}
      </Section>

      <Section icon={<House aria-hidden="true" />} title="Home address" detail={data.home ? 'Saved' : 'Not set'}>
      <label className="field">Address<input value={data.home} onChange={(e) => update({ ...data, home: e.target.value })} /></label>
      </Section>

      <Section icon={<FileText aria-hidden="true" />} title="Document vault" detail={`${docs.length} saved`}>
      {docs.map((d) => (
        <fieldset key={d.id}>
          <p><strong>{d.label}</strong></p>
          <button type="button" className="remove" onClick={() => removeDocument(d.id).then(refresh)}><Trash2 aria-hidden="true" />Remove this document</button>
        </fieldset>
      ))}
      <label className="field">Document name<input value={docLabel} onChange={(e) => setDocLabel(e.target.value)} /></label>
      <label className="field">Add its photo
        <input type="file" accept="image/*" onChange={(e) => pick(e, async (image) => {
          await addDocument(docLabel.trim() || 'Document', image);
          setDocLabel('');
          setMessage('Document saved, encrypted on this phone.');
          await refresh();
        }, 1600)} />
      </label>
      </Section>

      {/* With sign-in on, the demo opens by itself for the Ayesha account only. */}
      {!authConfigured && (
        <button type="button" className="button secondary" onClick={loadDemo}>
          {confirmDemo ? 'Tap again to replace these details' : 'Load demo: Ayesha'}
        </button>
      )}

      <div className="status" aria-live="polite">{message}</div>
      {native
        ? <button type="button" className="button" onClick={turnOn}>Save and turn on reminders</button>
        : <p className="muted">Reminders need the Android app.</p>}
      <Link className="button secondary" href="/app/">Done</Link>
      <Account />
    </div>
  );
}
