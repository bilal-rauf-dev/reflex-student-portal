import { Check, CircleAlert } from 'lucide-react';
import { Button } from '../../components/Button/Button.jsx';
import { EmptyState } from '../../components/EmptyState/EmptyState.jsx';
import { OfflineBanner } from '../../components/OfflineBanner/OfflineBanner.jsx';
import { Skeleton } from '../../components/Skeleton/Skeleton.jsx';
import { SyncLabel } from '../../components/SyncLabel/SyncLabel.jsx';
import { useTranslation } from '../../hooks/useTranslation.js';

const sources = {
  'S-05': 'instructor', 'S-06': 'instructor', 'S-07': 'instructor', 'S-08': 'instructor',
  'S-09': 'registrar', 'S-10': 'registrar', 'S-11': 'registrar', 'S-12': 'registrar',
  'S-13': 'accounts', 'S-14': 'accounts', 'S-15': 'student', 'S-16': 'student',
};
const specialty = { 'S-06': 'attendance', 'S-08': 'marks' };

export function ScreenFeedback({ screen, state, title, parent, retry, hasRecords, children }) {
  const { t } = useTranslation();
  const source = t(`shell.source.${sources[screen.id] ?? 'reflex'}`);
  const back = { to: parent?.to ?? '/', label: parent
    ? t('component.backTo', { parent: parent.label }) : t('nav.home') };
  const area = specialty[screen.id];
  const loadingKey = screen.id === 'S-11' ? 'registration.loading' : area ? `${area}.screen.loading` : null;

  switch (state) {
    case 'loading':
      return <Skeleton label={loadingKey ? t(loadingKey) : t('shell.state.loading', { title })}>
        {t('shell.state.loadingDetail', { source })}
      </Skeleton>;
    case 'empty':
      if (screen.id === 'S-11') return children;
      if (area) return <>
        <EmptyState title={t(`${area}.screen.emptyTitle`)} action={back}>{t(`${area}.screen.emptyDetail`)}</EmptyState>
        {area === 'marks' && <Button variant="secondary" to="/settings/notifications">{t('marks.screen.alert')}</Button>}
      </>;
      return <EmptyState title={t('shell.state.emptyTitle')} action={back}>
        {t('shell.state.empty', { title, source })}
      </EmptyState>;
    case 'error':
      if (screen.id === 'S-11') return children;
      return <>
        <EmptyState icon={CircleAlert} title={area ? t(`${area}.screen.error`) : t('shell.state.errorTitle')}
          action={{ label: t('common.retry'), onClick: retry }}>
          {t('shell.state.error', { title, source })}
        </EmptyState>
        {area && <Button variant="secondary" to={area === 'marks' ? '/marks?state=offline' : back.to}>
          {t(area === 'marks' ? 'marks.screen.saved' : 'shell.goBack')}
        </Button>}
      </>;
    case 'offline':
      return <>
        <OfflineBanner />
        {hasRecords || screen.id === 'S-03' ? <>
          {!['S-04', 'S-06', 'S-03'].includes(screen.id) && <SyncLabel />}
          {children}
        </> : <EmptyState title={t('shell.state.emptyTitle')} action={back}>
          {t('shell.state.offlineEmpty', { title, source })}
        </EmptyState>}
      </>;
    case 'success':
      return <section className="screen-card screen-inline" role="status">
        <Check size={24} aria-hidden="true" />
        <p>{t('shell.state.success', { title })}</p>
      </section>;
    case 'disabled':
      if (['S-03', 'S-11'].includes(screen.id)) return children;
      return <section className="screen-card">
        <p>{t('shell.state.disabledDetail', { title, source })}</p>
        <Button disabled>{t('shell.state.disabledAction')}</Button>
      </section>;
    default:
      return children;
  }
}
