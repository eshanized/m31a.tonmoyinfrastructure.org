import { test, expect } from '@playwright/test';

const VIEWPORTS = [
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'desktop-1280', width: 1280, height: 800 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'mobile-390', width: 390, height: 844 },
  { name: 'narrow-mobile-320', width: 320, height: 568 },
];

const PRIMARY_ROUTES = [
  '/', '/about', '/announcements', '/architecture', '/blog', '/changelog',
  '/community', '/features', '/getting-started', '/integrations', '/security', '/use-cases',
];

test.describe('Visual QA & Viewport Responsiveness', () => {
  for (const vp of VIEWPORTS) {
    test(`renders homepage cleanly at ${vp.name} (${vp.width}x${vp.height}) with zero horizontal overflow`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/');
      await expect(page.locator('h1')).toBeVisible();
      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
      expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 2);
      await page.screenshot({ path: `test-results/screenshots/${vp.name}-homepage.png`, fullPage: false });
    });

    test(`renders features page cleanly at ${vp.name} (${vp.width}x${vp.height})`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/features');
      await expect(page.locator('h1')).toBeVisible();
      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
      expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 2);
      await page.screenshot({ path: `test-results/screenshots/${vp.name}-features.png`, fullPage: false });
    });

    test(`renders announcements page cleanly at ${vp.name} (${vp.width}x${vp.height})`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/announcements');
      await expect(page.locator('h1')).toBeVisible();
      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
      expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 2);
      await page.screenshot({ path: `test-results/screenshots/${vp.name}-announcements.png`, fullPage: false });
    });

    test(`renders dark mode cleanly at ${vp.name} (${vp.width}x${vp.height})`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/');
      await page.evaluate(() => document.documentElement.classList.add('dark'));
      await expect(page.locator('html')).toHaveClass(/dark/);
      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
      expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 2);
      await page.screenshot({ path: `test-results/screenshots/${vp.name}-dark-mode.png`, fullPage: false });
    });

    test(`keeps all primary routes within the viewport at ${vp.name}`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      for (const route of PRIMARY_ROUTES) {
        await page.goto(route);
        await expect(page.locator('main')).toBeVisible();
        const dimensions = await page.evaluate(() => ({
          documentWidth: document.documentElement.scrollWidth,
          bodyWidth: document.body.scrollWidth,
          viewportWidth: document.documentElement.clientWidth,
        }));
        expect(
          Math.max(dimensions.documentWidth, dimensions.bodyWidth),
          `${route} overflows at ${vp.width}px: ${JSON.stringify(dimensions)}`,
        ).toBeLessThanOrEqual(dimensions.viewportWidth + 2);
      }
    });
  }

  test('respects prefers-reduced-motion for hero animations', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');

    const animationsAreReduced = await page.evaluate(() => {
      const elements = Array.from(document.querySelectorAll('#hero .animate-entrance, #hero .status-dot'));
      return elements.length > 0 && elements.every((element) => {
        const duration = getComputedStyle(element).animationDuration;
        return duration.split(',').every((value) => {
          const amount = Number.parseFloat(value);
          return value.trim().endsWith('ms') ? amount <= 0.1 : amount * 1000 <= 0.1;
        });
      });
    });

    expect(animationsAreReduced).toBe(true);
  });
});
