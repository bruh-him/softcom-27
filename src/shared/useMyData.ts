'use client';
import { useEffect, useState } from 'react';
import { emptyData, readMyData, type MyData } from '../core/myData';

export const DATA_KEY = 'my-helper.data';

/** Reads and saves the details on this phone only. */
export function useMyData() {
  const [data, setData] = useState<MyData>(emptyData);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try { setData(readMyData(localStorage.getItem(DATA_KEY))); } catch { /* keep the demo */ }
    setLoaded(true);
  }, []);

  function save(next: MyData): boolean {
    setData(next);
    try { localStorage.setItem(DATA_KEY, JSON.stringify(next)); return true; } catch { return false; }
  }

  return { data, loaded, save };
}
