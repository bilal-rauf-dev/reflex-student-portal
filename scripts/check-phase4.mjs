import assert from 'node:assert/strict';
import { collectBrowserErrors, screenReady, withPreview } from './browser-preview.mjs';

const named = (root, role, name) => root.getByRole(role, { name, exact: true });
const href = (page, path) => page.locator(`main a[href="#${path}"]`).first();

async function keyActivate(control, key = 'Enter') {
  await control.focus();
  await control.press(key);
}

await withPreview(async (browser, base) => {
  const failures = [];
  for (const width of [360, 1280]) {
    const context = await browser.newContext({ viewport: { width, height: width === 1280 ? 600 : 800 }, reducedMotion: 'reduce' });
    const page = await context.newPage();
    collectBrowserErrors(page, failures);
    const open = (path) => page.goto(base + '#' + path);
    await open('/');
    await screenReady(page, 'S-04');
    await named(page, 'link', 'Check attendance').click();
    await screenReady(page, 'S-06');
    assert.equal(await page.locator('.type-hero').innerText(), '2');
    assert.ok(await page.locator('.status-mark').first().evaluate((mark) => mark.offsetWidth < mark.parentElement.offsetWidth));

    if (width === 1280) {
      const result = await page.locator('.nav__list').evaluate((list) => {
        const brand = list.previousElementSibling;
        const before = brand.getBoundingClientRect().top;
        list.scrollTop = list.scrollHeight;
        return { before, after: brand.getBoundingClientRect().top, scrolled: list.scrollTop };
      });
      assert.equal(result.before, result.after);
      assert.ok(result.scrolled > 0);
    }

    const log = named(page, 'button', 'Full log');
    await keyActivate(log);
    const dialog = page.locator('dialog:modal');
    await dialog.waitFor();
    assert.equal(await dialog.locator('li').count(), 36);
    await page.keyboard.press('Shift+Tab');
    assert.ok(await dialog.evaluate((element) => element.contains(document.activeElement)));
    await page.keyboard.press('Escape');
    await dialog.waitFor({ state: 'hidden' });
    assert.ok(await log.evaluate((element) => element === document.activeElement));

    const setAlert = named(page, 'button', 'Set alert');
    await keyActivate(setAlert);
    await dialog.waitFor();
    await keyActivate(named(dialog, 'switch', 'Attendance at risk'), 'Space');
    await keyActivate(named(dialog, 'button', 'Save'));
    await page.getByText('Alert set for Computer Networks', { exact: true }).waitFor();
    assert.ok(await setAlert.evaluate((element) => element === document.activeElement));
    await keyActivate(setAlert);
    await keyActivate(named(dialog, 'link', 'All alert settings'));
    await screenReady(page, 'S-18');
    assert.equal(await named(page, 'switch', 'Attendance at risk').getAttribute('aria-checked'), 'true');

    await open('/');
    await href(page, '/marks').click();
    await screenReady(page, 'S-07');
    await href(page, '/marks/CS2006').click();
    await screenReady(page, 'S-08');
    const header = page.locator('.screen-dark .screen-between');
    assert.equal(await header.innerText(), 'Target 70');
    await named(page, 'button', '70').click();
    assert.match(await page.locator('.screen-dark').innerText(), /33\s+of 50 needed in the Final/);
    assert.equal(await page.evaluate(() => document.getAnimations().length), 0);

    await open('/');
    await href(page, '/registration').click();
    await screenReady(page, 'S-11');
    await named(page, 'link', '+ Add course').click();
    await screenReady(page, 'S-12');
    const row = page.locator('main li').filter({ hasText: 'Deep Learning' });
    await named(row, 'button', 'Add').click();
    await screenReady(page, 'S-11');
    await named(page, 'button', 'Save draft').click();
    await page.getByText('Draft saved · not registered yet', { exact: true }).waitFor();

    await open('/search');
    await screenReady(page, 'search');
    const query = named(page.getByRole('banner'), 'searchbox', 'Search courses, fees, terms');
    await query.fill('Computer Networks');
    await named(page, 'link', 'Computer Networks').waitFor();
    await named(page, 'button', 'Clear search').click();
    assert.equal(await query.inputValue(), '');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth === document.documentElement.clientWidth));
    await context.close();
    console.log(`T1–T3, keyboard, Search and reduced motion verified at ${width} px.`);
  }

  const animated = await browser.newContext({ reducedMotion: 'no-preference' });
  const motionPage = await animated.newPage();
  await motionPage.addInitScript(() => {
    const transition = document.startViewTransition?.bind(document);
    if (!transition) return;
    window.reflexTransitions = 0;
    document.startViewTransition = (...args) => {
      window.reflexTransitions += 1;
      return transition(...args);
    };
  });
  collectBrowserErrors(motionPage, failures);
  await motionPage.goto(base + '#/');
  await screenReady(motionPage, 'S-04');
  await named(motionPage, 'link', 'Check attendance').click();
  await screenReady(motionPage, 'S-06');
  await motionPage.waitForFunction(() => document.querySelector('.type-hero').textContent === '2');
  assert.equal(await motionPage.locator('html').getAttribute('data-route-motion'), 'forward');
  const transitions = await motionPage.evaluate(() => window.reflexTransitions);
  if (transitions !== undefined) assert.ok(transitions > 0);
  await animated.close();

  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto(base + '#/attendance/CS3001');
  await screenReady(page, 'S-06');
  await page.waitForFunction(() => Boolean(navigator.serviceWorker?.controller));
  await context.setOffline(true);
  const reopened = await context.newPage();
  await reopened.goto(base + '#/attendance/CS3001');
  await screenReady(reopened, 'S-06', 'offline');
  await reopened.locator('.offline-banner').waitFor();
  assert.equal(await reopened.locator('.type-hero').innerText(), '2');
  await context.close();
  console.log('An offline tab reopened with the cached production shell under the project base path.');
  assert.deepEqual(failures, []);
}, { base: '/reflex-student-portal/' });
