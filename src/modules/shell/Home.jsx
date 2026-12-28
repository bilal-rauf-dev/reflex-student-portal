import { BookOpen, CalendarDays, CircleHelp, ClipboardList, FileText, GraduationCap, Inbox, ReceiptText } from 'lucide-react';
import { useState } from 'react';
import { NeedsAttentionCard } from '../../components/NeedsAttentionCard/NeedsAttentionCard.jsx';
import { Button } from '../../components/Button/Button.jsx';
import { MotionLink } from '../../components/Motion/MotionLink.jsx';
import { StatusMark } from '../../components/StatusMark/StatusMark.jsx';
import { SyncLabel } from '../../components/SyncLabel/SyncLabel.jsx';
import { Tile } from '../../components/Tile/Tile.jsx';
import { useData } from '../../hooks/DataProvider.js';
import { useDashboard } from '../../hooks/useDashboard.js';
import { usePreferences } from '../../hooks/usePreferences.js';
import { useTranslation } from '../../hooks/useTranslation.js';
import { formatDate } from '../../lib/dates.js';
import { buildHomeAttention } from '../../lib/homeAttention.js';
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
  const { courses, challans, semesters, notifications, now } = useData();
  const { preferences } = usePreferences();
  const [expanded, setExpanded] = useState(false);
  const items = buildHomeAttention({ attendance: dashboard.atRisk, challans, semesters, notifications,
    courses, seenMarks: preferences.seenMarks, now });
  const [first, ...rest] = items;
  const visibleRows = expanded ? rest : rest.slice(0, 3);
  const title = (item) => item.title ?? tm(item.titleMessage);
  const reason = (item) => tm(offline && item.offlineReason ? item.offlineReason : item.reason);
  const status = (item) => item.tier === 'urgent' ? 'below' : item.tier === 'soon' ? 'at-risk' : 'new';
  const { attendanceCounts, progress, pendingRequests, window } = dashboard;
  const newMarks = dashboard.newMarks.find(({ payload }) => !preferences.seenMarks?.includes(payload.courseCode));
  const { nextDue } = dashboard;
  const dueDate = nextDue && formatDate(nextDue.dueDate);

  const details = {
    'S-05': t('home.attendanceSummary', attendanceCounts),
    'S-07': newMarks ? t('home.marksSummary', { course: courses.find(({ code }) => code === newMarks.payload.courseCode)?.title ?? newMarks.payload.courseCode }) : t('home.marksQuiet'),
    'S-11': offline ? t('common.offline.countdownSuppressed') : window?.opensIn > 0
      ? <div className="screen-stack"><bdi className="type-display">{window.opensIn}</bdi><span>{t('home.opensIn')}</span></div>
      : tm(dashboard.registration),
    'S-13': nextDue && (offline
      ? t('shell.home.recordedDueDate', { date: dueDate })
      : t(nextDue.message.key, { ...nextDue.message.values, amount: nextDue.amount.toLocaleString('en-PK'), date: dueDate })),
    'S-09': tm(progress.headline),
    'S-10': tm(progress.creditsMessage),
    'S-15': t('home.requestsSummary', { count: pendingRequests }),
    'S-21': t('home.helpSummary'),
  };

  return <>
    <header className="home-greeting">
      <h1>{tm(dashboard.greeting)}</h1>
      <SyncLabel />
    </header>
    <div className="home-layout">
      <div className="home-layout__attention">
        {first && <div className="home-attention">
          <NeedsAttentionCard title={title(first)} value={first.answer?.value} status={status(first)}
            statusLabel={t(`home.attention.tier.${first.tier}`)} shared={first.shared}
            action={{ to: first.to, label: t(first.actionKey) }}>
            {first.answer ? tm(first.answer.message) : reason(first)}
          </NeedsAttentionCard>
          <p className="type-caption">{t('common.estimate')} · <a href="https://flexstudent.nu.edu.pk/">{t('common.viewRecord')}</a></p>
          {rest.length > 0 && <ul className="home-attention__list" id="home-attention-list">
            {visibleRows.map((item) => <li key={item.id}>
              <MotionLink className="home-attention__row" to={item.to}>
                <strong>{title(item)}</strong>
                <span>{reason(item)}</span>
                <StatusMark status={status(item)} label={t(`home.attention.tier.${item.tier}`)} />
              </MotionLink>
            </li>)}
          </ul>}
          {rest.length > 3 && <Button variant="secondary" className="home-attention__toggle" aria-expanded={expanded}
            aria-controls="home-attention-list" onClick={() => setExpanded(!expanded)}>
            {t(expanded ? 'home.attention.showLess' : 'home.attention.showMore')}
          </Button>}
        </div>}
        {!first && <div className="home-attention"><p>{t('home.nothingNeedsAttention')}</p>
          <p className="type-caption">{t('common.estimate')} · <a href="https://flexstudent.nu.edu.pk/">{t('common.viewRecord')}</a></p>
        </div>}
      </div>
      <div className="home-tiles">
        {tiles.map(([id, icon, tone, wide]) => (
          <Tile key={id} to={screenById[id].path} title={t(screenById[id].title)} icon={icon} tone={tone} wide={wide}>
            {details[id]}
          </Tile>
        ))}
      </div>
    </div>
  </>;
}
