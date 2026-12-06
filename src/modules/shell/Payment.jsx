import { MotionLink as Link } from '../../components/Motion/MotionLink.jsx';
import { useTranslation } from '../../hooks/useTranslation.js';

export function Payment() {
  const { t } = useTranslation();
  return <>
    <p>{t('payment.intro')}</p>
    {['bank', 'online'].map((method) => (
      <details className="screen-card glossary-item" key={method}>
        <summary>{t(`payment.${method}`)}</summary>
        <ol className="payment-steps">
          {[1, 2, 3].map((step) => <li key={step}>{t(`payment.${method}.${step}`)}</li>)}
        </ol>
      </details>
    ))}
    <a className="screen-link" href="https://flexstudent.nu.edu.pk/">{t('payment.official')}</a>
    <Link className="screen-link" to="/fees">{t('fees.title')}</Link>
  </>;
}
