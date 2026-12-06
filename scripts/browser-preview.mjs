import { existsSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { build, preview } from 'vite';

export async function withPreview(run, { base } = {}) {
  const config = base ? { base } : {};
  await build(config);
  const server = await preview({ ...config, preview: { host: '127.0.0.1', port: 0, strictPort: true } });
  try {
    const source = process.env.REFLEX_PLAYWRIGHT_MODULE;
    const { chromium } = source ? await import(pathToFileURL(source).href) : await import('playwright');
    const executablePath = process.env.REFLEX_CHROMIUM_EXECUTABLE;
    const launch = executablePath ? { executablePath }
      : existsSync(chromium.executablePath()) ? {} : { channel: 'chrome' };
    const browser = await chromium.launch(launch);
    try {
      const configuredBase = server.config.base.startsWith('/') ? server.config.base : '/';
      const address = server.httpServer.address();
      await run(browser, `http://127.0.0.1:${address.port}${configuredBase}`);
    } finally {
      await browser.close();
    }
  } finally {
    await new Promise((resolve, reject) => server.httpServer.close((error) => error ? reject(error) : resolve()));
  }
}

export function collectBrowserErrors(page, failures) {
  page.on('pageerror', (error) => failures.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') {
      failures.push(`${message.text()} ${message.location().url}`);
    }
  });
}

export async function screenReady(page, id, state = 'default') {
  await page.locator(`main [data-screen-id="${id}"][data-screen-state="${state}"]`).waitFor();
}
