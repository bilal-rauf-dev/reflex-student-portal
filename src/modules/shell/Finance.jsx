import { Button } from '../../components/Button/Button.jsx';
import { StatusMark } from '../../components/StatusMark/StatusMark.jsx';
import { SyncLabel } from '../../components/SyncLabel/SyncLabel.jsx';
import { useData, useNow } from '../../hooks/DataProvider.js';
import { useTranslation } from '../../hooks/useTranslation.js';
import { formatDate } from '../../lib/dates.js';
import { amountLabel } from '../../lib/prototype.js';
import { buildFinanceTimeline } from '../../lib/selectors.js';

export function Finance({ state }) {
  const { t } = useTranslation();
  const { challans } = useData();
  const now = useNow();
  const { rows, outstanding } = buildFinanceTimeline(challans, now);
  const next = outstanding.findLast(({ isOverdue }) => !isOverdue) ?? outstanding.at(-1);
  const offline = state === 'offline';
  const summary = (fee) => t(fee.message.key, { ...fee.message.values,
    amount: amountLabel(fee.amount), date: formatDate(fee.message.values.date) });
  return <>
    {!offline && <SyncLabel />}
    {next ? <section className="screen-card">
      <div className="screen-between">
        <h2>{t('fees.next')}</h2>
        <StatusMark status={next.isOverdue ? 'below' : 'at-risk'}
          label={t(next.isOverdue ? 'fees.status.overdue' : offline ? 'fees.status.unpaid' : 'fees.dueMark',
            { count: next.daysRemaining })} />
      </div>
      <bdi className="type-display">{t('fees.amount', { amount: amountLabel(next.amount) })}</bdi>
      <p>{offline ? t('shell.home.recordedDueDate', { date: formatDate(next.dueDate) }) : summary(next)}</p>
      {offline && <p className="type-caption">{t('common.offline.countdownSuppressed')}</p>}
      <Button to="/fees/how-to-pay">{t('fees.howToPay')}</Button>
    </section> : <p>{t('fees.empty.nothingDue')}</p>}
    {outstanding.some((fee) => fee !== next) && <section className="screen-card">
      <h2>{t('fees.other')}</h2>
      {outstanding.filter((fee) => fee !== next).map((fee) => <p key={fee.id}>
        {offline ? t('fees.recorded', { amount: amountLabel(fee.amount), date: formatDate(fee.dueDate) }) : summary(fee)}
      </p>)}
    </section>}
    <section className="screen-card">
      <h2>{t('fees.history.title')}</h2>
      <ul className="screen-list">
        {rows.filter(({ status }) => status === 'paid').map((fee) => (
          <li key={fee.id} className="screen-record"><span>{summary(fee)}</span><strong>{t('fees.status.paid')}</strong></li>
        ))}
      </ul>
    </section>
  </>;
}
