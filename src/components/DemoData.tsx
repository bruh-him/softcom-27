'use client';
import { usePathname } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import { readMyData } from '../core/myData';
import { isAndroidApp, reschedule } from '../notifications/schedule';
import { ayeshaData, ayeshaDocuments } from '../shared/ayesha';
import { addDocument, listDocuments } from '../shared/documents';
import { DATA_KEY } from '../shared/useMyData';

// Raise this when the made-up details change, so devices showing the old demo get the new one.
const DEMO = '4';

/** The presentation starts with Ayesha's made-up details. Details a family entered are left alone. */
async function prepare() {
  const current = readMyData(localStorage.getItem(DATA_KEY));
  const empty = !current.name && !current.home && !current.family.length && !current.places.length && !current.habits.length;
  if (localStorage.getItem(`${DATA_KEY}.demo`) !== DEMO && (empty || current.name === 'Ayesha')) {
    localStorage.setItem(DATA_KEY, JSON.stringify(await ayeshaData()));
    localStorage.setItem(`${DATA_KEY}.demo`, DEMO);
    const saved = new Set((await listDocuments()).map((d) => d.label));
    for (const doc of await ayeshaDocuments()) if (!saved.has(doc.label)) await addDocument(doc.label, doc.image);
  }
  if (isAndroidApp()) await reschedule(readMyData(localStorage.getItem(DATA_KEY)), false);
}

let preparing: Promise<void> | null = null;

export function DemoData({ children }: { children: ReactNode }) {
  const inApp = usePathname().startsWith('/app');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!inApp) return;
    preparing ??= prepare().catch(() => {});
    void preparing.then(() => setReady(true));
  }, [inApp]);

  if (inApp && !ready) return <p className="muted" role="status">Opening…</p>;
  return <>{children}</>;
}
