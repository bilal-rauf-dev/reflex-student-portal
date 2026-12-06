import { useMemo } from 'react';
import { useData, useNow } from './DataProvider.js';
import { usePreferences } from './usePreferences.js';
import { buildDashboard } from '../lib/selectors.js';

/** Everything the Today screen shows, including the positive empty state. */
export function useDashboard() {
  const data = useData();
  const now = useNow();
  const { preferences } = usePreferences();
  return useMemo(
    () => buildDashboard(data, now, preferences.attendanceThreshold),
    [data, now, preferences.attendanceThreshold],
  );
}
