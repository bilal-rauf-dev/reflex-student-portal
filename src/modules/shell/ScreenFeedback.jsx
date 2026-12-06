import { Check, CircleAlert } from 'lucide-react';
import { Button } from '../../components/Button/Button.jsx';
import { Dialog } from '../../components/Dialog/Dialog.jsx';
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

export function screenLoadingLabel(screen, title, t) {
  const area = specialty[screen.id];
  const key = screen.id === 'S-11' ? 'registration.loading' : area ? `${area}.screen.loading` : 'shell.state.loading';
  return t(key, { title });
}

export function ScreenFeedback({ screen, state, title, parent, retry, openSaved, signInAgain, hasRecords, children }) {
  const { t } = useTranslation();
  const source = t(`shell.source.${sources[screen.id] ?? 'reflex'}`);
  const back = { to: parent?.to ?? '/', label: parent
    ? t('component.backTo', { parent: parent.label }) : t('nav.home') };
  const area = specialty[screen.id];

  switch (state) {
    case 'server-error':
      return <section className="screen-card screen-app-error" role="alert">
        <CircleAlert size={24} aria-hidden="true" />
        <h2>{t('shell.state.errorTitle')}</h2>
        <p>{t('shell.state.serverError')}</p>
        <div className="screen-inline">
          <Button onClick={retry}>{t('common.retry')}</Button>
          <Button variant="secondary" onClick={openSaved}>{t('shell.state.openSaved')}</Button>
        </div>
      </section>;
    case 'session-expired':
      return <Dialog open title={t('shell.state.expiredTitle')} cancelLabel={t('shell.login')} onClose={signInAgain}>
        <p>{t('shell.state.expired')}</p>
      </Dialog>;
    case 'loading':
      return <Skeleton label={screenLoadingLabel(screen, title, t)} />;
    case 'empty':
      if (['S-11', 'S-17'].includes(screen.id)) return children;
      if (screen.id === 'S-15') return <EmptyState title={t('requests.empty')} action={back}>{t('requests.emptyDetail')}</EmptyState>;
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
