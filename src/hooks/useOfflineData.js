import { useMemo } from 'react';
import { useData } from './DataProvider.js';
import { useOnline } from './useOnline.js';
import { useDemoControls } from './useScreenState.js';

/** Cached views carry their sync age and suppress time-sensitive countdowns. */
export function useOfflineData() {
  const { syncLabel, lastSyncedAt, now } = useData();
  const browserOnline = useOnline();
  const { offline } = useDemoControls();
  const online = browserOnline && !offline;

  return useMemo(() => ({
    online,
    isStale: !online,
    lastSyncedAt,
    now,
    syncLabel,
    suppressCountdowns: !online,
    bannerMessage: online ? null : { key: 'common.offline.banner', values: { age: syncLabel?.key ?? '' } },
    countdownNote: online ? null : { key: 'common.offline.countdownSuppressed', values: {} },
  }), [online, lastSyncedAt, now, syncLabel]);
}
