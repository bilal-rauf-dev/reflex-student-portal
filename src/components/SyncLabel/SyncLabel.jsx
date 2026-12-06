import { useData } from '../../hooks/DataProvider.js';
import { useTranslation } from '../../hooks/useTranslation.js';
import './SyncLabel.css';

export function SyncLabel() {
  const { syncLabel } = useData();
  const { tm } = useTranslation();
  return syncLabel && <p className="sync-label type-caption">{tm(syncLabel)}</p>;
}
