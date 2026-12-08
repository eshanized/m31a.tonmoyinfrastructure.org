import { test, expect } from '@playwright/test';

const ROUTES = [
  { path: '/', titleExpected: /M31A/i },
  { path: '/features', titleExpected: /Features/i },
  { path: '/extensions', titleExpected: /Extensions Catalogue/i },
  { path: '/getting-started', titleExpected: /Getting Started/i },
  { path: '/use-cases', titleExpected: /Developer Workflows/i },
  { path: '/security', titleExpected: /Security/i },
  { path: '/integrations', titleExpected: /Providers and Integrations/i },
  { path: '/tutorials/telegram-remote-assistant', titleExpected: /M31A Remote Assistant/i },
  { path: '/architecture', titleExpected: /Architecture/i },
  { path: '/about', titleExpected: /About M31A/i },
  { path: '/blog', titleExpected: /Engineering Journal/i },
  { path: '/blog/2026-12-07-m31a-telegram-remote-assistant', titleExpected: /Controlling Your Local Coding Agent from Telegram/i },
  { path: '/blog/2026-12-05-m31a-v023', titleExpected: /Making Agent Work Easier/i },
  { path: '/blog/2026-12-05-m31a-impact-execution-aware-analysis', titleExpected: /What M31A Impact Adds/i },
  { path: '/announcements', titleExpected: /Announcements/i },
  { path: '/changelog', titleExpected: /Changelog/i },
  { path: '/community', titleExpected: /Community/i },
];

test.describe('Complete Route Coverage & 200 Status Verification', () => {
  for (const route of ROUTES) {
    test('loads ' + route.path + ' with status 200 and valid content', async ({ page }) => {
      const response = await page.goto(route.path);
      expect(response?.status()).toBe(200);
      await expect(page).toHaveTitle(route.titleExpected);

      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
      expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 2);
    });
  }

  test('generates an RSS feed from published articles', async ({ page }) => {
    const response = await page.request.get('/feed.xml');
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/rss+xml');
    const xml = await response.text();
    expect(xml).toContain('<rss version="2.0">');
    expect(xml).toContain('M31A v0.2.3: Making Agent Work Easier to Inspect and Continue');
  });

  test('redirects /docs to the official documentation site', async ({ page }) => {
    const response = await page.request.get('/docs', { maxRedirects: 0 });
    expect([307, 308, 301, 302]).toContain(response.status());
    expect(response.headers()['location']).toBe('https://eshanized.is-a.dev/M31A/');
  });
});
