'use client';
import { useEffect, useState } from 'react';
import { emptyData, readMyData, type MyData } from '../core/myData';
import { dataKey } from './account';


/** Reads and saves the details on this phone only. */
export function useMyData() {
  const [data, setData] = useState<MyData>(emptyData);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try { setData(readMyData(localStorage.getItem(dataKey()))); } catch { /* stay empty */ }
    setLoaded(true);
  }, []);

  function save(next: MyData): boolean {
    setData(next);
    try { localStorage.setItem(dataKey(), JSON.stringify(next)); return true; } catch { return false; }
  }

  return { data, loaded, save };
}
