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

export function ScreenFeedback({ screen, state, title, parent, retry, hasRecords, children }) {
  const { t } = useTranslation();
  const source = t(`shell.source.${sources[screen.id] ?? 'reflex'}`);
  const back = { to: parent?.to ?? '/', label: parent
    ? t('component.backTo', { parent: parent.label }) : t('nav.home') };

  switch (state) {
    case 'loading':
      return <Skeleton label={t('shell.state.loading', { title })}>
        {t('shell.state.loadingDetail', { source })}
      </Skeleton>;
    case 'empty':
      return <EmptyState title={t('shell.state.emptyTitle')} action={back}>
        {t('shell.state.empty', { title, source })}
      </EmptyState>;
    case 'error':
      return <EmptyState icon={CircleAlert} title={t('shell.state.errorTitle')}
        action={{ label: t('common.retry'), onClick: retry }}>
        {t('shell.state.error', { title, source })}
      </EmptyState>;
    case 'offline':
      return <>
        <OfflineBanner />
        {hasRecords ? <>
          {screen.id !== 'S-04' && <SyncLabel />}
          {screen.id === 'S-03' ? <Button to="/" variant="secondary">{t('shell.state.cached')}</Button> : children}
        </> : <EmptyState title={t('shell.state.emptyTitle')} action={back}>
          {t('shell.state.offlineEmpty', { title, source })}
        </EmptyState>}
      </>;
    case 'success':
      return <section className="shell__card shell__status" role="status">
        <Check size={24} aria-hidden="true" />
        <p>{t('shell.state.success', { title })}</p>
      </section>;
    case 'disabled':
      return <section className="shell__card">
        <p>{t('shell.state.disabledDetail', { title, source })}</p>
        <Button disabled>{t('shell.state.disabledAction')}</Button>
      </section>;
    default:
      return children;
  }
}
