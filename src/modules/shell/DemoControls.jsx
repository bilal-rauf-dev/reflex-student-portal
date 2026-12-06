import { useDemoControls } from '../../hooks/useScreenState.js';
import { useTranslation } from '../../hooks/useTranslation.js';

const controls = [
  ['offline', 'shell.demo.offline'],
  ['serverError', 'shell.demo.error'],
];

export function DemoControls() {
  const { t } = useTranslation();
  const { setFlags, ...flags } = useDemoControls();

  return (
    <section className="shell__card demo-controls">
      <h2>{t('shell.demo.title')}</h2>
      {controls.map(([key, label]) => (
        <label className="demo-controls__switch" key={key}>
          <input type="checkbox" role="switch" checked={flags[key]}
            onChange={(event) => {
              const { checked } = event.currentTarget;
              setFlags((current) => ({ ...current, [key]: checked }));
            }} />
          <span>{t(label)}</span>
        </label>
      ))}
    </section>
  );
}
