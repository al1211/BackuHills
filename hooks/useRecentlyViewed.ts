'use client';

// hooks/useRecentlyViewed.ts
// Customer ne jo products dekhe, unki id browser mein yaad rakhta hai (sabse naya pehle).
import { useCallback, useEffect, useState } from 'react';

const KEY = 'backum-recently-viewed-v1';
const MAX_ITEMS = 8;

export function useRecentlyViewed() {
  const [ids, setIds] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  // Page load hone ke baad saved list padhte hain
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed)) {
        setIds(parsed.filter((x): x is string => typeof x === 'string').slice(0, MAX_ITEMS));
      }
    } catch {
      // Storage band ho sakta hai, tab list khali rehti hai
    }
    setReady(true);
  }, []);

  // Har badlav par save, par pehli padhai ke baad hi
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(ids));
    } catch {
      // ignore
    }
  }, [ids, ready]);

  // Ye product sabse upar le aao (pehle se ho to duplicate nahi banta)
  const add = useCallback((id: string) => {
    setIds((prev) => [id, ...prev.filter((x) => x !== id)].slice(0, MAX_ITEMS));
  }, []);

  return { ids, ready, add };
}