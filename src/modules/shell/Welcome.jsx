import { useEffect, useState } from 'react';
import { BookOpen, Check, CloudOff } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useMotionNavigate as useNavigate } from '../../components/Motion/MotionLink.jsx';
import { Brand } from '../../components/Brand/Brand.jsx';
import { Button } from '../../components/Button/Button.jsx';
import { usePreferences } from '../../hooks/usePreferences.js';
import { useTranslation } from '../../hooks/useTranslation.js';
import { LanguageControl } from './LanguageControl.jsx';

const cards = [['answer', BookOpen], ['symbols', Check], ['offline', CloudOff]];

export function Splash() {
  const { t } = useTranslation();
  const { preferences } = usePreferences();
  const { search } = useLocation();
  const navigate = useNavigate();
  const next = preferences.seenOnboarding ? '/login' : '/onboarding';

  useEffect(() => {
    if (new URLSearchParams(search).has('state')) return undefined;
    const timer = setTimeout(() => navigate(next, { replace: true }), 1200);
    return () => clearTimeout(timer);
  }, [navigate, next, search]);

  return <section className="screen-card welcome-splash">
    <Brand full />
    <p className="type-h2">{t('login.tagline')}</p>
    <Button to={next} variant="text">{t('welcome.continue')}</Button>
  </section>;
}

export function Onboarding() {
  const { t } = useTranslation();
  const { update } = usePreferences();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [key, Icon] = cards[step];
  const last = key === 'offline';

  function finish() {
    update({ seenOnboarding: true });
    navigate('/login', { replace: true });
  }

  return <>
    <section className="screen-card" aria-live="polite">
      {step === 0 ? <Brand full /> : <Icon size={24} aria-hidden="true" />}
      <h2>{t(`welcome.${key}.title`)}</h2>
      <p>{t(`welcome.${key}.text`)}</p>
    </section>
    {step === 0 && <LanguageControl />}
    <div className="screen-inline">
      {step > 0 && <Button variant="secondary" onClick={() => setStep((value) => value - 1)}>{t('common.back')}</Button>}
      <Button onClick={last ? finish : () => setStep((value) => value + 1)}>{t(last ? 'shell.login' : 'welcome.next')}</Button>
      <Button variant="text" onClick={finish}>{t('welcome.skip')}</Button>
    </div>
  </>;
}
