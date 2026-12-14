import { test, expect } from '@playwright/test';

const VIEWPORTS = [
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'desktop-1280', width: 1280, height: 800 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'mobile-390', width: 390, height: 844 },
  { name: 'narrow-mobile-320', width: 320, height: 568 },
];

test.describe('Visual QA & Viewport Responsiveness', () => {
  for (const vp of VIEWPORTS) {
    test(`renders homepage cleanly at ${vp.name} (${vp.width}x${vp.height}) with zero horizontal overflow`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/');

      // Verify page loaded
      await expect(page.locator('h1')).toBeVisible();

      // Ensure no horizontal scrollbar overflow
      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
      expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 2);

      // Capture screenshot for visual inspection
      await page.screenshot({
        path: `test-results/screenshots/${vp.name}-homepage.png`,
        fullPage: false,
      });
    });

    test(`renders features page cleanly at ${vp.name} (${vp.width}x${vp.height})`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/features');

      await expect(page.locator('h1')).toBeVisible();

      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
      expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 2);

      await page.screenshot({
        path: `test-results/screenshots/${vp.name}-features.png`,
        fullPage: false,
      });
    });

    test(`renders announcements page cleanly at ${vp.name} (${vp.width}x${vp.height})`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/announcements');

      await expect(page.locator('h1')).toBeVisible();

      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
      expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 2);

      await page.screenshot({
        path: `test-results/screenshots/${vp.name}-announcements.png`,
        fullPage: false,
      });
    });

    test(`renders dark mode cleanly at ${vp.name} (${vp.width}x${vp.height})`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/');

      // Apply dark mode directly on <html>
      await page.evaluate(() => document.documentElement.classList.add('dark'));

      // Ensure dark mode class is applied
      await expect(page.locator('html')).toHaveClass(/dark/);

      // Verify no horizontal overflow in dark mode
      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
      expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 2);

      await page.screenshot({
        path: `test-results/screenshots/${vp.name}-dark-mode.png`,
        fullPage: false,
      });
    });
  }

  test('renders walkthrough video element with valid MP4 source', async ({ page }) => {
    await page.goto('/');

    const video = page.locator('video').first();
    await expect(video).toBeVisible();

    const src = await video.locator('source').getAttribute('src');
    expect(src).toBe('/videos/intro.mp4');
  });

  test('opens mobile navigation menu cleanly at 375x812', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');

    const openBtn = page.getByRole('button', { name: /open navigation menu/i });
    await expect(openBtn).toBeVisible();
    await openBtn.click();

    const dialog = page.getByRole('dialog', { name: /mobile navigation/i });
    await expect(dialog).toBeVisible();
    const box = await dialog.boundingBox();
    expect(box.height).toBeGreaterThan(500);
  });

  test('renders the engineering journal cleanly at every supported viewport', async ({ page }) => {
    for (const vp of VIEWPORTS) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/blog');

      await expect(page.locator('h1')).toContainText(/Engineering,/i);
      await expect(page.locator('.blog-featured')).toContainText(/Featured dispatch/i);
      await expect(page.locator('.blog-featured')).toBeVisible();
      await expect(page.locator('.blog-article-list')).toBeVisible();

      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
      expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 2);

      await page.screenshot({
        path: 'test-results/screenshots/' + vp.name + '-blog.png',
        fullPage: true,
      });
    }
  });

  test('search and category filters update the journal archive', async ({ page }) => {
    await page.goto('/blog');

    const search = page.getByRole('searchbox', { name: 'Search journal articles' });
    await search.fill('OpenCode');
    await expect(page.getByRole('heading', { name: /Continue OpenCode Sessions/i })).toBeVisible();
    await expect(page.locator('.blog-featured')).toHaveCount(0);

    await search.fill('');
    await page.getByRole('button', { name: /^Release/ }).click();
    await expect(page.getByRole('heading', { name: /Matching articles/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /M31A v0\.2\.4/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Continue OpenCode Sessions/i })).toHaveCount(0);

    await page.getByRole('button', { name: /^All/ }).click();
    await expect(page.locator('.blog-featured')).toBeVisible();
  });

  test('renders available cover artwork on article detail pages', async ({ page }) => {
    await page.goto('/blog/2026-12-07-m31a-telegram-remote-assistant');
    const cover = page.locator('.blog-article-cover img');
    await expect(cover).toBeVisible();
    await expect(cover).toHaveAttribute('alt', /mobile messaging client/i);
  });


  test('renders the redesigned single-article reading experience', async ({ page }) => {
    test.setTimeout(180000);
    const articleRoutes = [
      '/blog/2026-12-07-m31a-telegram-remote-assistant',
      '/blog/2026-12-09-m31a-opencode-session-continuation',
    ];

    for (const route of articleRoutes) {
      for (const vp of VIEWPORTS) {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        await page.goto(route);

        await expect(page.locator('.blog-article-breadcrumb')).toBeVisible();
        await expect(page.locator('.blog-article-byline')).toBeVisible();
        await expect(page.locator('.blog-article-cover-frame')).toBeVisible();
        await expect(page.locator('.blog-reading-main')).toBeVisible();
        await expect(page.locator('.blog-prose-editorial')).toBeVisible();
        await expect(page.locator('.blog-article-author-card')).toBeVisible();

        const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
        const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
        expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 2);

        await page.screenshot({
          path: 'test-results/screenshots/' + vp.name + '-article-' + route.split('/').pop() + '.png',
          fullPage: true,
        });
      }
    }
  });

  test('article table of contents navigates to the selected section', async ({ page }) => {
    await page.goto('/blog/2026-12-07-m31a-telegram-remote-assistant');

    const firstTocLink = page.locator('.blog-toc-editorial a').first();
    await expect(firstTocLink).toBeVisible();
    const targetId = await firstTocLink.getAttribute('href');
    expect(targetId).toMatch(/^#/);
    await firstTocLink.click();
    await expect(page).toHaveURL((url) => url.hash === targetId);
    await expect(page.locator(targetId)).toBeVisible();
  });


  test('applies the M31A signature fonts to their intended roles', async ({ page }) => {
    await page.goto('/');

    const roles = await page.evaluate(() => {
      const root = window.getComputedStyle(document.documentElement);
      const clean = (value) => value.replace(/["']/g, '').trim();
      const heading = document.querySelector('h1');
      const technicalLabel = document.querySelector('.font-mono');

      return {
        displayToken: clean(root.getPropertyValue('--font-bricolage-grotesque')),
        sansToken: clean(root.getPropertyValue('--font-instrument-sans')),
        monoToken: clean(root.getPropertyValue('--font-ibm-plex-mono')),
        bodyFamily: clean(window.getComputedStyle(document.body).fontFamily),
        headingFamily: heading ? clean(window.getComputedStyle(heading).fontFamily) : '',
        technicalFamily: technicalLabel ? clean(window.getComputedStyle(technicalLabel).fontFamily) : '',
      };
    });

    expect(roles.displayToken).toBeTruthy();
    expect(roles.sansToken).toBeTruthy();
    expect(roles.monoToken).toBeTruthy();
    expect(roles.bodyFamily).toContain(roles.sansToken);
    expect(roles.headingFamily).toContain(roles.displayToken);
    expect(roles.technicalFamily).toContain(roles.monoToken);
  });

});
