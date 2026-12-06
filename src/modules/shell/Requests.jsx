import { useState } from 'react';
import { MotionLink as Link } from '../../components/Motion/MotionLink.jsx';
import { ActionBar } from '../../components/ActionBar/ActionBar.jsx';
import { Button } from '../../components/Button/Button.jsx';
import { Dialog } from '../../components/Dialog/Dialog.jsx';
import { Input } from '../../components/Input/Input.jsx';
import { StatusMark } from '../../components/StatusMark/StatusMark.jsx';
import { Toast } from '../../components/Toast/Toast.jsx';
import { useData, useNow } from '../../hooks/DataProvider.js';
import { usePreferences } from '../../hooks/usePreferences.js';
import { useTranslation } from '../../hooks/useTranslation.js';
import { canSubmitRequest, mergeRequests, testAttachment, updateRequest } from '../../lib/account.js';
import { formatDate } from '../../lib/dates.js';
import { buildRequestsInbox } from '../../lib/selectors.js';

function useRequestRecords() {
  const { requests } = useData();
  const { preferences } = usePreferences();
  return mergeRequests(requests, preferences.requestChanges);
}

export function RequestsInbox() {
  const { t, tm } = useTranslation();
  const { rows } = buildRequestsInbox(useRequestRecords());
  return <ul className="screen-list">
    {rows.map((row) => <li key={row.id}>
      <Link to={`/requests/${row.id}`} className="screen-card screen-record-link">
        <div className="screen-between">
          <strong>{tm(row.typeLabel)}</strong>
          <StatusMark label={tm(row.stateLabel)} status={row.isActionable ? 'safe' : 'unknown'} />
        </div>
        {row.detail && <p>{tm(row.detail)}</p>}
      </Link>
    </li>)}
    {!rows.length && <li>{t('requests.empty')}</li>}
  </ul>;
}

export function RequestDetail({ id, state }) {
  const { t, tm } = useTranslation();
  const now = useNow();
  const records = useRequestRecords();
  const request = records.find((item) => item.id === id);
  const { preferences, update } = usePreferences();
  const [attachment, setAttachment] = useState(null);
  const [fileError, setFileError] = useState(null);
  const [confirm, setConfirm] = useState(null);
  const [toast, setToast] = useState(null);
  if (!request) return null;
  const { rows: [row] } = buildRequestsInbox([request]);
  const type = tm(row.typeLabel);
  const courses = request.courseIds.join(', ') || t('requests.noCourse');
  const canSubmit = canSubmitRequest(request, now);
  const canWithdraw = ['submitted', 'under-review'].includes(request.state);
  const offline = state === 'offline';

  function apply() {
    const next = updateRequest(request, confirm, now, attachment);
    if (!next) return;
    const changes = preferences.requestChanges ?? {};
    const saved = update({ requestChanges: { ...changes, [id]: next } });
    setToast({ key: saved ? confirm === 'submit' ? 'requests.submitted.success' : 'requests.withdrawn'
      : 'requests.storageIssue', undo: confirm === 'withdraw' ? changes : null });
    setAttachment(null);
    setConfirm(null);
  }

  return <>
    <section className="screen-card">
      <div className="screen-between"><h2>{type}</h2><StatusMark label={tm(row.stateLabel)} status={row.isActionable ? 'safe' : 'unknown'} /></div>
      <p>{t('requests.forCourses', { courses })}</p>
      {row.detail && <p>{tm(row.detail)}</p>}
      {request.decidedAt && <p>{t('requests.decisionDate', { date: formatDate(request.decidedAt) })}</p>}
      {request.attachment && <p>{t('requests.savedAttachment', { name: request.attachment.name })}</p>}
    </section>
    {offline && <p>{t('requests.reconnect')}</p>}
    {canSubmit && <form className="screen-card" onSubmit={(event) => {
      event.preventDefault();
      if (!fileError && !offline) setConfirm('submit');
    }}>
      <Input type="file" accept=".pdf,.jpg,.jpeg,.png" label={t('requests.attachmentLabel')}
        hint={t('requests.attachmentHint')} error={tm(fileError)} disabled={offline} onChange={(event) => {
          const file = event.target.files[0];
          const issue = testAttachment(file);
          setFileError(issue);
          setAttachment(file && !issue ? { name: file.name, sizeBytes: file.size, mimeType: file.type } : null);
        }} />
      <ActionBar><Button type="submit" className="button--pinned" disabled={Boolean(fileError) || offline}>{t('requests.submit')}</Button></ActionBar>
    </form>}
    {canWithdraw && <Button variant="text" disabled={offline} onClick={() => setConfirm('withdraw')}>{t('requests.withdraw')}</Button>}
    <Dialog open={Boolean(confirm)} variant={confirm === 'withdraw' ? 'destructive' : 'confirm'}
      title={t(confirm === 'withdraw' ? 'requests.withdrawTitle' : 'requests.confirm.title')}
      confirmLabel={t(confirm === 'withdraw' ? 'requests.withdrawAction' : 'requests.submit')}
      onClose={() => setConfirm(null)} onConfirm={apply}>
      <p>{t(confirm === 'withdraw' ? 'requests.withdrawDetail' : 'requests.confirm.body', { type, courses })}</p>
      {confirm === 'submit' && attachment && <p>{t('requests.savedAttachment', { name: attachment.name })}</p>}
    </Dialog>
    <Toast message={toast && t(toast.key)} onDismiss={() => setToast(null)}
      onUndo={toast?.undo ? () => {
        const next = { ...preferences.requestChanges };
        if (toast.undo[id]) next[id] = toast.undo[id];
        else delete next[id];
        update({ requestChanges: next });
      } : undefined} />
  </>;
}
