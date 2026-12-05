'use client';
import { useEffect, useState } from 'react';
import { demoData, readMyData, type MyData } from '../core/myData';
import { dataKey } from './account';


/** Reads and saves the details on this phone only. */
export function useMyData() {
  const [data, setData] = useState<MyData>(demoData);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try { setData(readMyData(localStorage.getItem(dataKey()))); } catch { /* keep the demo */ }
    setLoaded(true);
  }, []);

  function save(next: MyData): boolean {
    setData(next);
    try { localStorage.setItem(dataKey(), JSON.stringify(next)); return true; } catch { return false; }
  }

  return { data, loaded, save };
}
