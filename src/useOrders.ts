import { useCallback, useSyncExternalStore } from 'react';
import type { SetStateAction } from 'react';
import type { Order } from './types';

const key = 'fetchy_orders';
const listeners = new Set<() => void>();
let memory: Order[] | undefined;
let last: string | null | undefined;
let blocked = false;

function read() {
  if (blocked) return memory;
  try {
    const raw = localStorage.getItem(key);
    if (raw !== last) {
      last = raw;
      memory = undefined;
      const rows = JSON.parse(raw ?? 'null');
      if (Array.isArray(rows) && rows.every(o => o && typeof o.id === 'string' &&
        Array.isArray(o.items) && Number.isInteger(o.stepIndex))) memory = rows;
    }
  } catch { /* Keep the demo usable without storage. */ }
  return memory;
}

function publish() {
  listeners.forEach(fn => fn());
}

function subscribe(fn: () => void) {
  const sync = (e: StorageEvent) => {
    if (e.key === key || e.key === null) fn();
  };
  listeners.add(fn);
  window.addEventListener('storage', sync);
  return () => {
    listeners.delete(fn);
    window.removeEventListener('storage', sync);
  };
}

export function useOrders(seed: Order[]) {
  const orders = useSyncExternalStore(subscribe, read) ?? seed;
  const update = useCallback((change: SetStateAction<Order[]>) => {
    const next = typeof change === 'function' ? change(read() ?? seed) : change;
    memory = next;
    try {
      last = JSON.stringify(next);
      localStorage.setItem(key, last);
      blocked = false;
    } catch { blocked = true; }
    publish();
  }, [seed]);
  return [orders, update] as const;
}
