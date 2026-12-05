// Document pictures, encrypted on this phone with a key that cannot be exported.
// This protects stored files; anyone who can open the app can still view them.

import { documentsName } from './account';

export type Doc = { id: number; label: string; image: string };
type Row = { id: number; label: string; iv: Uint8Array<ArrayBuffer>; data: ArrayBuffer };

const done = <T,>(request: IDBRequest<T>) => new Promise<T>((resolve, reject) => {
  request.onsuccess = () => resolve(request.result);
  request.onerror = () => reject(request.error);
});

function database(): Promise<IDBDatabase> {
  const request = indexedDB.open(documentsName(), 1);
  request.onupgradeneeded = () => {
    request.result.createObjectStore('keys');
    request.result.createObjectStore('docs', { keyPath: 'id' });
  };
  return done(request);
}

const store = (db: IDBDatabase, name: string, mode: IDBTransactionMode) => db.transaction(name, mode).objectStore(name);

async function key(db: IDBDatabase): Promise<CryptoKey> {
  const saved = await done<CryptoKey | undefined>(store(db, 'keys', 'readonly').get('docs'));
  if (saved) return saved;
  const made = await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  await done(store(db, 'keys', 'readwrite').put(made, 'docs'));
  return made;
}

export async function addDocument(label: string, image: string): Promise<void> {
  const db = await database();
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await key(db), new TextEncoder().encode(image));
  await done(store(db, 'docs', 'readwrite').put({ id: Date.now() + Math.random(), label, iv, data } satisfies Row));
}

export async function listDocuments(): Promise<Doc[]> {
  const db = await database();
  const rows = await done<Row[]>(store(db, 'docs', 'readonly').getAll());
  const secret = await key(db);
  return Promise.all(rows.map(async ({ id, label, iv, data }) => ({
    id, label, image: new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, secret, data)),
  })));
}

export async function removeDocument(id: number): Promise<void> {
  const db = await database();
  await done(store(db, 'docs', 'readwrite').delete(id));
}
