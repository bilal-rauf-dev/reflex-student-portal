import { createContext, createElement, useContext, useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useOnline } from './useOnline.js';

const states = new Set(['default', 'loading', 'empty', 'error', 'offline', 'success', 'disabled', 'permission-denied', 'server-error', 'session-expired']);
const defaultFlags = { offline: false, serverError: false };
const DemoContext = createContext({ ...defaultFlags, setFlags: () => {} });

export function DemoProvider({ children }) {
  const [flags, setFlags] = useState(defaultFlags);
  const value = useMemo(() => ({ ...flags, setFlags }), [flags]);
  return createElement(DemoContext.Provider, { value }, children);
}

export function useDemoControls() {
  return useContext(DemoContext);
}

/** The hash query takes precedence over the screen lifecycle and data availability. */
export function useScreenState({ hasRecords = true, loadVersion = 0 } = {}) {
  const { pathname, search } = useLocation();
  const [loaded, setLoaded] = useState(null);
  const online = useOnline();
  const simulation = useDemoControls();
  const forced = new URLSearchParams(search).get('state');

  useEffect(() => {
    const timer = setTimeout(() => setLoaded({ pathname, loadVersion }), 600);
    return () => clearTimeout(timer);
  }, [pathname, loadVersion]);

  if (states.has(forced)) return forced;
  if (loaded?.pathname !== pathname || loaded?.loadVersion !== loadVersion) return 'loading';
  if (simulation.serverError) return 'server-error';
  if (!online || simulation.offline) return 'offline';
  return hasRecords ? 'default' : 'empty';
}
