import { useSyncExternalStore } from 'react';

const KEY = 'reflex.preferences';

export const DEFAULT_PREFERENCES = {
  locale: 'en',
  theme: 'system',
  textScale: 1,
  attendanceThreshold: 80,
  feeNoticeDays: 7,
  notifications: {
    'attendance-threshold': false,
    'marks-published': false,
    'fee-due': false,
    'registration-open': false,
    'request-decision': false,
  },
  delivery: 'immediate',
};

/**
 * Per-viewer settings, held in localStorage.
 *
 * Every read and write is wrapped: a private window, cleared site data or a browser
 * set to block storage all make this throw, and a settings screen that crashes the
 * app because storage is unavailable is worse than one that quietly uses defaults.
 */
function read() {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return DEFAULT_PREFERENCES;
    return { ...DEFAULT_PREFERENCES, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

function write(value) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

// One snapshot per browser tab keeps every mounted screen and translation hook in step.
let snapshot = read();
const listeners = new Set();

function publish(value) {
  snapshot = value;
  listeners.forEach((listener) => listener());
}

function onStorage(event) {
  if (event.key === KEY || event.key === null) publish(read());
}

function subscribe(listener) {
  if (listeners.size === 0) window.addEventListener('storage', onStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener('storage', onStorage);
  };
}

const getSnapshot = () => snapshot;

function update(patch) {
  const next = { ...snapshot, ...patch };
  const saved = write(next);
  publish(next);
  return saved;
}

function reset() {
  try { window.localStorage.removeItem(KEY); } catch { /* storage unavailable */ }
  publish(DEFAULT_PREFERENCES);
}

export function usePreferences() {
  const preferences = useSyncExternalStore(subscribe, getSnapshot);

  return { preferences, update, reset };
}
