import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { screens } from '../src/modules/shell/screens.js';
import { collectBrowserErrors, screenReady, withPreview } from './browser-preview.mjs';

const output = fileURLToPath(new URL('../docs/assets/hifi/', import.meta.url));
const screenNames = [
  'splash', 'onboarding', 'login', 'home', 'attendance-list', 'attendance-detail', 'marks-list',
  'marks-projection', 'transcript', 'degree-progress', 'registration-planner', 'course-search',
  'finance-timeline', 'payment-how-to', 'requests-inbox', 'request-detail', 'notifications',
  'alert-settings', 'profile-privacy', 'display-language', 'help-glossary',
];
const variants = ['default', 'loading', 'empty', 'error', 'offline', 'success', 'disabled'];
const phones = { width: 360, height: 800 };
const desktops = { width: 1280, height: 800 };
const details = { 'S-06': '/attendance/CS3001', 'S-08': '/marks/CS2006', 'S-16': '/requests/rq-02' };
const plans = screens.map(({ id, path }, i) => ({
  id, route: details[id] ?? path, slug: id.toLowerCase() + '-' + screenNames[i],
}));
const screen = (id) => plans.find((entry) => entry.id === id);
const results = [];
const failures = [];

function fileFor(plan, state) {
  return { ...plan, state, file: `${plan.slug}__${state}.png`, label: state,
    path: state === 'default' ? plan.route : `${plan.route}?state=${state}` };
}

const jobs = plans.flatMap((plan) => variants.map((state) => fileFor(plan, state)));
for (const id of ['S-04', 'S-06', 'S-08', 'S-11']) {
  const plan = screen(id);
  jobs.push({ ...fileFor(plan, 'default'), file: plan.slug + '__full-page.png', label: 'default · full page', fullPage: true });
  jobs.push({ ...fileFor(plan, 'default'), file: plan.slug + '__desktop.png', label: 'default · desktop', viewport: desktops });
}

const appStates = [
  ['offline', 'S-06', '/attendance/CS3001?state=offline'],
  ['server-error', 'S-04', '/?state=server-error'],
  ['session-expired', 'S-06', '/attendance/CS3001?state=session-expired'],
  ['permission-denied', 'S-18', '/settings/notifications?state=permission-denied#attendance-at-risk'],
  ['first-use', 'S-02', '/onboarding'],
];
for (const [label, id, path] of appStates) {
  jobs.push({ file: `app-wide__${label}.png`, id, label: 'app-wide · ' + label, path,
    state: label === 'first-use' ? 'default' : label });
}

for (const [key, id, b] of [
  ['home', 'S-04', '/alt/home-b'],
  ['attendance', 'S-06', '/alt/attendance-b'],
  ['marks', 'S-08', '/alt/marks-b'],
]) {
  jobs.push({ ...fileFor(screen(id), 'default'), file: `ab-${key}__a.png`, label: 'alternative · A' });
  jobs.push({ id, path: b, state: 'default', file: `ab-${key}__b.png`, label: 'alternative · B' });
}

jobs.push(
  { id: 'ALT', path: '/alt', state: 'default', label: 'comparison index', file: 'ab__index.png' },
  { id: 'search', path: '/search', state: 'default', label: 'default', file: 'search__default.png' },
  { id: 'search', path: '/search?q=a', state: 'default', label: 'grouped results', file: 'search__grouped-results.png' },
  { id: 'search', path: '/search?q=nomatch', state: 'default', label: 'no results', file: 'search__no-results.png' },
  { ...fileFor(screen('S-06'), 'default'), file: 's-06-attendance-detail__urdu.png', label: 'default · Urdu', urdu: true },
  { ...fileFor(screen('S-06'), 'default'), file: 's-06-attendance-detail__full-log.png', label: 'Full log sheet', overlay: 'Full log' },
  { ...fileFor(screen('S-06'), 'default'), file: 's-06-attendance-detail__set-alert.png', label: 'Set alert sheet', overlay: 'Set alert' },
);

async function prepare(page) {
  await page.evaluate(async () => {
    await Promise.race([document.fonts.ready, new Promise((resolve) => setTimeout(resolve, 600))]);
    await Promise.all([...document.images].map((img) => img.decode().catch(() => {})));
  });
}

async function grab(page, base, job) {
  await page.goto('about:blank');
  await page.setViewportSize(job.viewport ?? phones);
  if (job.urdu) {
    await page.goto(base + '#/settings/display');
    await screenReady(page, 'S-20');
    await page.getByRole('button', { name: 'اردو', exact: true }).click();
    await page.waitForFunction(() => document.documentElement.lang === 'ur');
  }
  await page.goto(base + '#' + job.path, { waitUntil: 'domcontentloaded' });
  await screenReady(page, job.id, job.state);
  if (job.overlay) {
    await page.getByRole('button', { name: job.overlay, exact: true }).click();
    await page.locator('dialog:modal').waitFor();
  }
  await prepare(page);
  await page.screenshot({ path: join(output, job.file), fullPage: job.fullPage, animations: 'disabled' });
  results.push(job);
}

async function captureGallery(browser, base) {
  const context = await browser.newContext({ viewport: phones, deviceScaleFactor: 2, reducedMotion: 'reduce' });
  try {
    const page = await context.newPage();
    collectBrowserErrors(page, failures);
    await page.goto(base + '#/design-system');
    await page.locator('.design-system').waitFor();
    await prepare(page);
    const file = 'design-system__full-page.png';
    await page.screenshot({ path: join(output, file), fullPage: true, animations: 'disabled' });
    results.push({ id: 'Design system', label: 'full page', file, path: '/design-system', fullPage: true });

    for (const frame of await page.locator('[data-component-group]').all()) {
      const group = await frame.getAttribute('data-component-group');
      const slug = group.replace(/[A-Z]/g, (letter) => '-' + letter.toLowerCase());
      const groupFile = `design-system__${slug}.png`;
      await frame.screenshot({ path: join(output, groupFile), animations: 'disabled' });
      results.push({ id: 'Design system', label: await frame.locator('h2').first().textContent(), file: groupFile, path: '/design-system' });
    }
  } finally {
    await context.close();
  }
}

await mkdir(output, { recursive: true });
await withPreview(async (browser, base) => {
  const queue = [...jobs];
  const workers = Array.from({ length: 4 }, async () => {
    const context = await browser.newContext({ viewport: phones, deviceScaleFactor: 2, reducedMotion: 'reduce' });
    try {
      const page = await context.newPage();
      await page.addInitScript(() => {
        try { window.localStorage.removeItem('reflex.preferences'); } catch { /* opaque about:blank origin */ }
      });
      collectBrowserErrors(page, failures);
      for (let job = queue.shift(); job; job = queue.shift()) {
        try {
          await grab(page, base, job);
        } catch (error) {
          throw new Error('Capture failed for ' + job.file, { cause: error });
        }
      }
    } finally {
      await context.close();
    }
  });
  await Promise.all([...workers, captureGallery(browser, base)]);
  assert.deepEqual(failures, [], 'Browser errors during capture');
}, { base: '/reflex-student-portal/' });

const sorted = results.sort((a, b) => a.file.localeCompare(b.file));
assert.equal(new Set(sorted.map(({ file }) => file)).size, sorted.length);
const index = [
  '# Phase 4 screenshot index',
  '',
  `Generated by \`npm run shots\`. Includes ${sorted.length} PNG files.`,
  'Phone captures use a 360 × 800 viewport at 2× density. Desktop captures use 1280 × 800 at 2×.',
  'The capture run uses reduced motion and waits for the first-load skeleton before capturing the default screen.',
  '',
  '| File | Screen | State | Hash route |',
  '| --- | --- | --- | --- |',
  ...sorted.map(({ file, id, label, path }) => `| [${file}](${file}) | ${id} | ${label} | \`#${path}\` |`),
].join('\n') + '\n';
await writeFile(join(output, 'INDEX.md'), index);
console.log(`Captured ${sorted.length} PNGs in docs/assets/hifi.`);
