import { CloudOff } from 'lucide-react';
import { useData } from '../../hooks/DataProvider.js';
import { useTranslation } from '../../hooks/useTranslation.js';
import './OfflineBanner.css';

export function OfflineBanner() {
  const { syncLabel } = useData();
  const { t } = useTranslation();
  const age = syncLabel && t(syncLabel.key.replace('lastSynced', 'syncAge'), syncLabel.values);

  return <div className="offline-banner" role="status">
    <CloudOff size={24} aria-hidden="true" />
    <p>{age ? t('common.offline.banner', { age }) : t('component.offline.unavailable')}</p>
  </div>;
}
