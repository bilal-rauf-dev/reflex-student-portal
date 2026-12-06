import assert from 'node:assert/strict';
import { collectBrowserErrors, screenReady } from './browser-preview.mjs';

const headerQuery = (page) => page.locator('#app-search');
const mainLink = (page, path) => page.locator(`main a[href="#${path}"]`).first();

export async function checkPersistentChrome(browser, base, failures, width) {
  const context = await browser.newContext({ viewport: { width, height: 520 } });
  try {
    const page = await context.newPage();
    collectBrowserErrors(page, failures);
    await page.addInitScript(() => {
      window.reflexMotion = [];
      const native = document.startViewTransition.bind(document);
      document.startViewTransition = (...args) => {
        const transition = native(...args);
        transition.ready.then(() => {
          window.reflexMotion.push(document.getAnimations().map((animation) => ({
            pseudo: animation.effect?.pseudoElement,
            name: animation.animationName,
          })));
        }, () => {});
        return transition;
      };
    });
    await page.goto(base + '#/');
    await screenReady(page, 'S-04');

    if (width >= 1024) {
      assert.equal(await headerQuery(page).isVisible(), false);
      await page.locator('.app-nav [data-nav-id="search"]').click();
      await screenReady(page, 'search');
      assert.equal(await headerQuery(page).isVisible(), true);
      assert.equal(await headerQuery(page).evaluate((field) => field === document.activeElement), true);
      await headerQuery(page).fill('Computer Networks');
      await page.locator('.app-nav [data-nav-id="home"]').click();
      await screenReady(page, 'S-04');
      assert.equal(await headerQuery(page).isVisible(), false);

      const collapse = page.getByRole('button', { name: 'Collapse sidebar', exact: true });
      await collapse.focus();
      await collapse.press('Enter');
      await page.waitForFunction(() => document.querySelector('.app-nav').getBoundingClientRect().width === 96);
      assert.equal(await page.locator('.app-nav--collapsed .nav__brand .brand').isVisible(), false);
      assert.equal(await page.locator('.app-nav--collapsed [data-nav-id="home"] span').evaluate((label) => getComputedStyle(label).opacity), '0');
      const expand = page.getByRole('button', { name: 'Expand sidebar', exact: true });
      await expand.focus();
      await expand.press('Enter');
      await page.waitForFunction(() => document.querySelector('.app-nav').getBoundingClientRect().width === 264);
    } else {
      await headerQuery(page).fill('Computer Networks');
    }
    const scroll = await page.evaluate(() => {
      const header = document.querySelector('.app-header');
      const nav = document.querySelector('.app-nav');
      const list = nav.querySelector('.nav__list');
      list.scrollTop = 96;
      window.reflexChrome = { header, nav, list };
      return list.scrollTop;
    });
    if (width >= 1024) assert.ok(scroll > 0);

    const clickThrough = async (path, id) => {
      await mainLink(page, path).click();
      await screenReady(page, id);
      const current = await page.evaluate(() => {
        const { header, nav, list } = window.reflexChrome;
        return {
          header: header === document.querySelector('.app-header'),
          nav: nav === document.querySelector('.app-nav'),
          list: list === document.querySelector('.nav__list'),
          scroll: list.scrollTop,
        };
      });
      assert.deepEqual(current, { header: true, nav: true, list: true, scroll });
      assert.equal(await headerQuery(page).inputValue(), 'Computer Networks');
    };

    await clickThrough('/marks', 'S-07');
    await clickThrough('/marks/CS2006', 'S-08');
    const selected = page.locator(`.app-nav [data-nav-id="${width >= 1024 ? 'progress' : 'home'}"]`);
    assert.equal(await selected.getAttribute('aria-current'), 'location');
    assert.deepEqual(await selected.evaluate((element) => {
      const style = getComputedStyle(element);
      return [style.backgroundColor, style.color, style.fontWeight, element.querySelector('svg').getAttribute('stroke-width')];
    }), ['rgb(42, 74, 138)', 'rgb(255, 255, 255)', '700', '2.5']);
    assert.equal(await page.locator('.nav__rail').evaluate((element) => getComputedStyle(element).backgroundColor), 'rgb(18, 165, 217)');
    if (width >= 1024) {
      const hovered = page.locator('[data-nav-id="registration"]');
      await hovered.hover();
      assert.notEqual(await hovered.evaluate((element) => getComputedStyle(element).backgroundColor), 'rgb(42, 74, 138)');
      assert.equal(await hovered.evaluate((element) => getComputedStyle(element).fontWeight), '500');
      assert.equal(await hovered.getAttribute('aria-current'), null);
    }
    await clickThrough('/marks', 'S-07');
    await clickThrough('/', 'S-04');
    await clickThrough('/registration', 'S-11');
    await clickThrough('/', 'S-04');
    await clickThrough('/attendance/CS3001', 'S-06');
    const motion = await page.evaluate(() => window.reflexMotion);
    assert.ok(motion.some((frames) => frames.some(({ pseudo, name }) => pseudo === '::view-transition-new(screen)' && name === 'route-enter')));
    assert.ok(motion.some((frames) => frames.some(({ pseudo }) => pseudo === '::view-transition-group(headroom)')));
    const chromeAnimations = motion.flat().filter(({ pseudo }) => pseudo && /\((root|app-header|app-nav)\)$/.test(pseudo));
    assert.deepEqual(chromeAnimations, []);
    console.log(`Persistent chrome, nav selection, content-only native motion and shared headroom verified at ${width} px.`);
  } finally {
    await context.close();
  }
}

export async function checkFallbackMotion(browser, base, failures) {
  const context = await browser.newContext({ viewport: { width: 375, height: 750 } });
  try {
    const page = await context.newPage();
    collectBrowserErrors(page, failures);
    await page.addInitScript(() => {
      document.startViewTransition = undefined;
      window.reflexFallbackTargets = [];
      document.addEventListener('animationstart', ({ target, animationName }) => {
        if (animationName === 'route-enter') window.reflexFallbackTargets.push(target.className);
      });
    });
    await page.goto(base + '#/');
    await screenReady(page, 'S-04');
    await mainLink(page, '/marks').click();
    await screenReady(page, 'S-07');
    assert.equal(await page.locator('html').getAttribute('data-route-engine'), 'css');
    assert.deepEqual(await page.evaluate(() => window.reflexFallbackTargets), ['shell__screen']);
    console.log('The CSS route fallback animates only the changing screen.');
  } finally {
    await context.close();
  }
}

export async function checkResponsiveShell(browser, base, failures) {
  const context = await browser.newContext({ viewport: { width: 390, height: 750 }, reducedMotion: 'reduce' });
  try {
    const page = await context.newPage();
    collectBrowserErrors(page, failures);
    for (const width of [320, 360, 390, 768, 900, 1023]) {
      await page.setViewportSize({ width, height: 750 });
      for (const [path, id] of [['/', 'S-04'], ['/marks', 'S-07'], ['/attendance/CS3001', 'S-06'], ['/alt', 'ALT']]) {
        await page.goto(base + '#' + path);
        await screenReady(page, id);
        const metrics = await page.locator('.app-header').evaluate((element) => {
          const { left, right, top, bottom } = element.getBoundingClientRect();
          const root = document.documentElement;
          return {
            left, right, top, bottom,
            documentWidth: root.clientWidth, scrollWidth: root.scrollWidth,
            background: getComputedStyle(element).backgroundColor,
            mainTop: document.querySelector('main').getBoundingClientRect().top,
            fieldHeight: element.querySelector('input').getBoundingClientRect().height,
          };
        });
        assert.equal(metrics.left, 0);
        assert.equal(metrics.right, metrics.documentWidth);
        assert.equal(metrics.top, 0);
        assert.equal(metrics.scrollWidth, metrics.documentWidth);
        assert.equal(metrics.background, 'rgb(15, 30, 61)');
        assert.ok(metrics.mainTop >= metrics.bottom);
        assert.ok(metrics.fieldHeight >= 48);
      }
    }

    await page.setViewportSize({ width: 390, height: 750 });
    const cdp = await context.newCDPSession(page);
    await cdp.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: 34, left: 20, right: 18 } });
    await page.goto(base + '#/');
    await screenReady(page, 'S-04');
    assert.equal(await page.locator('.app-header').evaluate((element) => getComputedStyle(element).paddingTop), '42px');
    assert.equal(await page.locator('.app-header').evaluate((element) => element.getBoundingClientRect().top), 0);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    assert.equal(await page.locator('.app-header').evaluate((element) => element.getBoundingClientRect().top), 0);
    await cdp.send('Emulation.setSafeAreaInsetsOverride', { insets: {} });
    await cdp.detach();

    await page.goto('about:blank');
    await page.goto(base + '#/');
    await screenReady(page, 'S-04');
    await page.keyboard.press('Tab');
    assert.equal(await page.locator(':focus').getAttribute('href'), '#screen-content');
    await page.keyboard.press('Enter');
    assert.equal(await page.locator(':focus').getAttribute('id'), 'screen-content');
    await page.keyboard.press('Shift+Tab');
    assert.equal(await page.locator(':focus').getAttribute('type'), 'submit');
    await page.keyboard.press('Shift+Tab');
    assert.equal(await page.locator(':focus').getAttribute('id'), 'app-search');
    const searchTab = page.locator('[data-nav-id="search"]');
    await searchTab.focus();
    await page.keyboard.press('Enter');
    await screenReady(page, 'search');
    assert.equal(await page.locator(':focus').getAttribute('id'), 'app-search');
    assert.equal(await page.getByRole('searchbox').count(), 1);
    await headerQuery(page).fill('Computer Networks');
    await headerQuery(page).press('Enter');
    assert.match(page.url(), /#\/search\?q=Computer\+Networks$/);
    await page.getByRole('link', { name: 'Computer Networks', exact: true }).waitFor();
    await page.goto(base + '#/search?q=Operating+Systems&state=offline');
    await screenReady(page, 'search', 'offline');
    assert.equal(await headerQuery(page).inputValue(), 'Operating Systems');
    await page.locator('.offline-banner').waitFor();
    await headerQuery(page).fill('Computer Networks');
    await headerQuery(page).press('Enter');
    await screenReady(page, 'search', 'offline');
    await page.getByRole('link', { name: 'Computer Networks', exact: true }).waitFor();
    assert.equal(await page.evaluate(() => document.getAnimations().length), 0);

    await page.goto(base + '#/settings/display');
    await screenReady(page, 'S-20');
    await page.getByRole('button', { name: 'اردو', exact: true }).click();
    await page.waitForFunction(() => document.documentElement.dir === 'rtl');
    assert.equal(await page.locator('[data-nav-id="profile"]').getAttribute('aria-current'), 'location');
    const mobile = await headerQuery(page).boundingBox();
    const brand = await page.locator('.app-header__brand').boundingBox();
    assert.ok(mobile.x < brand.x);
    await page.setViewportSize({ width: 1280, height: 750 });
    await page.waitForFunction(() => document.querySelector('[data-nav-id="settings"]').getAttribute('aria-current') === 'page');
    const rtlNav = await page.locator('.app-nav').evaluate((element) => {
      const nav = element.getBoundingClientRect();
      const rail = document.querySelector('.nav__rail').getBoundingClientRect();
      const link = document.querySelector('[data-nav-id="settings"]').getBoundingClientRect();
      return { navRight: nav.right, railRight: rail.right, linkRight: link.right };
    });
    assert.equal(rtlNav.navRight, 1280);
    assert.equal(rtlNav.railRight, rtlNav.linkRight);
    await page.locator('.app-nav [data-nav-id="search"]').click();
    await screenReady(page, 'search');
    assert.equal(await headerQuery(page).isVisible(), true);
    const fieldGap = await page.locator('.app-header').evaluate((element) =>
      element.querySelector('form').getBoundingClientRect().left - element.getBoundingClientRect().left);
    assert.equal(fieldGap, 24);

    await page.goto(base + '#/login');
    await screenReady(page, 'S-03');
    assert.equal(await page.locator('.app-header, .app-nav').count(), 0);
    await page.goto(base + '#/');
    await screenReady(page, 'S-04');
    assert.equal(await headerQuery(page).inputValue(), '');
    console.log('Full-bleed widths, emulated safe areas, keyboard order, offline search, Urdu mirroring and separate public layout verified.');
  } finally {
    await context.close();
  }
}
