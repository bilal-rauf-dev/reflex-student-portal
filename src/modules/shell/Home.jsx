import { BookOpen, CalendarDays, CircleHelp, ClipboardList, FileText, GraduationCap, Inbox, ReceiptText } from 'lucide-react';
import { NeedsAttentionCard } from '../../components/NeedsAttentionCard/NeedsAttentionCard.jsx';
import { SyncLabel } from '../../components/SyncLabel/SyncLabel.jsx';
import { Tile } from '../../components/Tile/Tile.jsx';
import { useDashboard } from '../../hooks/useDashboard.js';
import { useTranslation } from '../../hooks/useTranslation.js';
import { formatDate } from '../../lib/dates.js';
import { screenById } from './screens.js';

const tiles = [
  ['S-05', ClipboardList, 'mist-blue', true],
  ['S-07', BookOpen],
  ['S-11', CalendarDays, 'mist-cyan'],
  ['S-13', ReceiptText, 'surface', true],
  ['S-09', FileText],
  ['S-10', GraduationCap],
  ['S-15', Inbox],
  ['S-21', CircleHelp],
];

export function Home({ offline = false }) {
  const { t, tm } = useTranslation();
  const dashboard = useDashboard();
  const atRisk = dashboard.atRisk.find((course) => course.code === 'CS3001');
  const attendance = '/attendance/CS3001';
  const { nextDue } = dashboard;
  const dueDate = nextDue && formatDate(nextDue.dueDate);

  const details = {
    'S-05': atRisk && t('shell.home.attendance', { course: atRisk.code }),
    'S-11': offline ? t('common.offline.countdownSuppressed') : tm(dashboard.registration),
    'S-13': nextDue && (offline
      ? t('shell.home.recordedDueDate', { date: dueDate })
      : t(nextDue.message.key, { ...nextDue.message.values, amount: nextDue.amount.toLocaleString('en-PK'), date: dueDate })),
  };

  return <>
    <header className="home-greeting">
      <h1>{tm(dashboard.greeting)}</h1>
      <SyncLabel />
    </header>
    {atRisk && <div className="home-attention">
      <NeedsAttentionCard title={atRisk.title} value={atRisk.headroom} status={atRisk.risk}
        action={{ to: attendance, label: t('design.sample.checkAttendance') }}>
        {atRisk.headroom > 1
          ? t('shell.home.headroom', { threshold: atRisk.headline.values.threshold })
          : tm(atRisk.headline)}
      </NeedsAttentionCard>
      <p className="type-caption">{t('common.estimate')} · <a href="https://flexstudent.nu.edu.pk/">{t('common.viewRecord')}</a></p>
    </div>}
    <div className="home-tiles">
      {tiles.map(([id, icon, tone, wide]) => (
        <Tile key={id} to={screenById[id].path} title={t(screenById[id].title)} icon={icon} tone={tone} wide={wide}>
          {details[id]}
        </Tile>
      ))}
    </div>
  </>;
}
