import assert from 'node:assert/strict';
import { checkFallbackMotion, checkPersistentChrome, checkResponsiveShell } from './check-critique.mjs';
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
    const context = await browser.newContext({ viewport: { width, height: width === 1280 ? 480 : 800 }, reducedMotion: 'reduce' });
    const page = await context.newPage();
    collectBrowserErrors(page, failures);
    const open = (path) => page.goto(base + '#' + path);
    await open('/');
    await screenReady(page, 'S-04');
    assert.equal(await page.locator('.attention-card h2').innerText(), 'Computer Architecture');
    assert.match(await page.locator('.attention-card').innerText(), /3\s+classes short of 80%/);
    assert.equal(await page.locator('.home-attention__row').count(), 3);
    assert.match(await page.locator('.home-attention__row').first().innerText(), /42,000/);
    const expand = named(page, 'button', 'Show more');
    assert.equal(await expand.getAttribute('aria-expanded'), 'false');
    assert.equal(await expand.evaluate((element) => Math.round(element.getBoundingClientRect().width)),
      await page.locator('.home-attention__row').first().evaluate((element) => Math.round(element.getBoundingClientRect().width)));
    await keyActivate(expand, 'Space');
    assert.equal(await page.locator('.home-attention__row').count() > 3, true);
    assert.equal(await named(page, 'button', 'Show less').getAttribute('aria-expanded'), 'true');
    await keyActivate(named(page, 'button', 'Show less'));
    const layout = await page.evaluate(() => {
      const attention = document.querySelector('.home-layout__attention').getBoundingClientRect();
      const tiles = document.querySelector('.home-tiles').getBoundingClientRect();
      return { attentionLeft: attention.left, attentionBottom: attention.bottom, tilesRight: tiles.right, tilesTop: tiles.top,
        overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth };
    });
    assert.equal(layout.overflow, false);
    if (width >= 1200) assert.ok(layout.tilesRight <= layout.attentionLeft);
    else assert.ok(layout.attentionBottom <= layout.tilesTop);
    await named(page, 'link', 'Check attendance').click();
    await screenReady(page, 'S-06');
    assert.match(page.url(), /#\/attendance\/EE3009$/);
    await open('/attendance/CS3001');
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

  for (const width of [320, 1023, 1024, 1199, 1200]) {
    const context = await browser.newContext({ viewport: { width, height: 800 }, reducedMotion: 'reduce' });
    const page = await context.newPage();
    collectBrowserErrors(page, failures);
    await page.goto(base + '#/');
    await screenReady(page, 'S-04');
    const boxes = await page.evaluate(() => {
      const attention = document.querySelector('.home-layout__attention').getBoundingClientRect();
      const tiles = document.querySelector('.home-tiles').getBoundingClientRect();
      return { attentionLeft: attention.left, attentionBottom: attention.bottom, tilesRight: tiles.right,
        tilesTop: tiles.top, overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth };
    });
    assert.equal(boxes.overflow, false);
    if (width >= 1200) assert.ok(boxes.tilesRight <= boxes.attentionLeft);
    else assert.ok(boxes.attentionBottom <= boxes.tilesTop);
    await page.goto(base + '#/?state=offline');
    await screenReady(page, 'S-04', 'offline');
    await keyActivate(named(page, 'button', 'Show more'));
    assert.match(await page.locator('.home-attention__list').innerText(), /Recorded due date/);
    assert.doesNotMatch(await page.locator('.home-attention__list').innerText(), /\b\d+ days? (ago|remaining|from now)\b/);
    await context.close();
  }

  const urdu = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
  await urdu.addInitScript(() => localStorage.setItem('reflex.preferences', JSON.stringify({ locale: 'ur' })));
  const urduPage = await urdu.newPage();
  await urduPage.goto(base + '#/');
  await screenReady(urduPage, 'S-04');
  assert.match(await urduPage.locator('.attention-card').innerText(), /3[\s\S]*80% سے کم/);
  assert.equal(await urduPage.locator('.attention-card a').getAttribute('href'), '#/attendance/EE3009');
  const urduExpand = named(urduPage, 'button', 'مزید دکھائیں');
  assert.equal(await urduExpand.getAttribute('aria-expanded'), 'false');
  await keyActivate(urduExpand, 'Space');
  assert.equal(await named(urduPage, 'button', 'کم دکھائیں').getAttribute('aria-expanded'), 'true');
  await urdu.close();

  for (const width of [375, 1280]) await checkPersistentChrome(browser, base, failures, width);
  await checkFallbackMotion(browser, base, failures);
  await checkResponsiveShell(browser, base, failures);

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
  await reopened.locator('.app-nav [data-nav-id="search"]').click();
  await screenReady(reopened, 'search', 'offline');
  await reopened.locator('#app-search').fill('Computer Networks');
  await reopened.locator('#app-search').press('Enter');
  await screenReady(reopened, 'search', 'offline');
  await reopened.getByRole('link', { name: 'Computer Networks', exact: true }).waitFor();
  await context.close();
  console.log('An offline tab reopened with the cached production shell under the project base path.');
  assert.deepEqual(failures, []);
}, { base: '/reflex-student-portal/' });
