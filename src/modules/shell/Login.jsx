import { useEffect, useState } from 'react';
import { CircleAlert } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useMotionNavigate as useNavigate } from '../../components/Motion/MotionLink.jsx';
import { Brand } from '../../components/Brand/Brand.jsx';
import { Button } from '../../components/Button/Button.jsx';
import { Dialog } from '../../components/Dialog/Dialog.jsx';
import { Input } from '../../components/Input/Input.jsx';
import { useData } from '../../hooks/DataProvider.js';
import { usePreferences } from '../../hooks/usePreferences.js';
import { useTranslation } from '../../hooks/useTranslation.js';
import { demoPassword, remainingLoginAttempts, validateLogin } from '../../lib/prototype.js';
import { LanguageControl } from './LanguageControl.jsx';

export function Login({ state }) {
  const { t } = useTranslation();
  const { student } = useData();
  const { preferences, update } = usePreferences();
  const location = useLocation();
  const navigate = useNavigate();
  const [roll, setRoll] = useState('');
  const [password, setPassword] = useState('');
  const [touched, setTouched] = useState({});
  const [remember, setRemember] = useState(false);
  const [passwordDialog, setPasswordDialog] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failures, setFailures] = useState(0);
  const attempts = remainingLoginAttempts(failures);
  const valid = validateLogin(roll, password);
  const offline = state === 'offline';
  const disabled = offline || state === 'disabled' || !valid.roll || !valid.password || !attempts;
  const wrongPassword = failures > 0 && attempts > 0;

  useEffect(() => {
    if (preferences.rememberedDemo && state === 'default' && !location.state?.returnTo
        && !new URLSearchParams(location.search).has('state')) navigate('/', { replace: true });
  }, [preferences.rememberedDemo, state, navigate, location.state, location.search]);

  useEffect(() => {
    if (!busy || offline) return;
    const timer = setTimeout(() => {
      if (roll === student.rollNumber && password === demoPassword) {
        update({ rememberedDemo: remember });
        navigate(location.state?.returnTo ?? '/', { replace: true });
      } else {
        setFailures((count) => count + 1);
        setBusy(false);
      }
    }, 600);
    return () => clearTimeout(timer);
  }, [busy, offline, roll, password, student.rollNumber, navigate, location.state, remember, update]);

  return <>
    <Brand full />
    <p>{t('login.tagline')}</p>
    <form className="screen-card" onSubmit={(event) => { event.preventDefault(); if (!disabled) setBusy(true); }} noValidate>
      <Input underline label={t('login.roll')} value={roll} autoComplete="username" spellCheck="false"
        onChange={(e) => setRoll(e.target.value)} onBlur={() => setTouched({ ...touched, roll: true })}
        error={touched.roll && !valid.roll ? t('login.rollError') : undefined} disabled={busy} />
      <Input type="password" label={t('design.variant.password')} value={password} autoComplete="current-password"
        onChange={(e) => setPassword(e.target.value)} onBlur={() => setTouched({ ...touched, password: true })}
        error={touched.password && !valid.password ? t('design.sample.passwordError') : undefined} disabled={busy} />
      <label className="screen-check">
        <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
        {t('login.remember')}
      </label>
      {offline && <p className="field__error"><CircleAlert size={20} aria-hidden="true" />{t('login.offline')}</p>}
      {!offline && failures > 0 && <p className="field__error" role="alert"><CircleAlert size={20} aria-hidden="true" />
        {wrongPassword ? t(attempts === 1 ? 'login.wrongOne' : 'login.wrong', { attempts }) : t('login.locked')}
      </p>}
      <Button type="submit" disabled={disabled} loading={busy && !offline} className="button--pinned">{t('shell.login')}</Button>
      <Button variant="text" onClick={() => setPasswordDialog(true)}>{t('login.forgot')}</Button>
    </form>
    <LanguageControl />
    <p className="type-caption">{t('login.trouble')}</p>
    <Dialog open={passwordDialog} title={t('login.forgot')} onClose={() => setPasswordDialog(false)}>
      <p>{t('login.reset')}</p><a className="screen-link" href="https://flexstudent.nu.edu.pk/">{t('common.officialRecord')}</a>
    </Dialog>
  </>;
}
