import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import path from 'node:path';

const REGISTRY_FILE = path.join(process.cwd(), 'public', 'extensions', 'registry.json');
const VIEWPORTS = [
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'desktop-1280', width: 1280, height: 800 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'mobile-390', width: 390, height: 844 },
  { name: 'narrow-mobile-320', width: 320, height: 568 },
];

function readRegistryEntries() {
  return JSON.parse(readFileSync(REGISTRY_FILE, 'utf8'));
}

test.describe('Extension Catalogue & Registry E2E', () => {
  test('serves /extensions with 200 and exposes /extensions/registry.json', async ({ page }) => {
    const pageResponse = await page.goto('/extensions');
    expect(pageResponse?.status()).toBe(200);
    await expect(page.locator('h1')).toContainText(/M31A extensions/i);

    const registryResponse = await page.request.get('/extensions/registry.json');
    expect(registryResponse.status()).toBe(200);
    const json = await registryResponse.json();
    expect(Array.isArray(json)).toBe(true);
  });

  test('supports search, category filtering, and copy command interaction', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']).catch(() => {});
    await page.goto('/extensions');

    const searchInput = page.getByRole('searchbox', { name: /Search extensions/i });
    await expect(searchInput).toBeVisible();
    await searchInput.fill('mcp');
    await expect(searchInput).toHaveValue('mcp');

    const clearBtn = page.getByRole('button', { name: /Clear search query/i });
    await expect(clearBtn).toBeVisible();
    await clearBtn.click();
    await expect(searchInput).toHaveValue('');

    const allButton = page.getByRole('button', { name: 'All Extensions' });
    await expect(allButton).toHaveAttribute('aria-pressed', 'true');

    const copyBtn = page.getByRole('button', { name: /Copy/i }).first();
    await expect(copyBtn).toBeVisible();
    await copyBtn.click();
    await expect(page.getByText('Copied').first()).toBeVisible();
  });

  test('navigates to /extensions from footer and verifies unknown detail slug returns 404', async ({ page }) => {
    await page.goto('/');
    await page.locator('footer').getByRole('link', { name: 'Extension Catalogue' }).click();
    await expect(page).toHaveURL(/\/extensions$/);

    const notFoundResp = await page.goto('/extensions/nonexistent-extension-slug');
    expect(notFoundResp?.status()).toBe(404);
  });

  test('renders published extension detail page when entries exist in registry.json', async ({ page }) => {
    const entries = readRegistryEntries();
    test.skip(entries.length === 0, 'No published extensions in registry.json yet');

    const first = entries[0];
    const slug = first.slug || first.extensionName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const resp = await page.goto(`/extensions/${slug}`);
    expect(resp?.status()).toBe(200);
    await expect(page.locator('h1')).toContainText(first.extensionName);
    await expect(page.getByText(/Third-party extension security notice/i)).toBeVisible();
  });

  test('supports light and dark themes on /extensions', async ({ page }) => {
    await page.goto('/extensions');
    const themeToggle = page.locator('button[title*="Theme"]:visible').first();
    await expect(themeToggle).toBeVisible();

    await themeToggle.click();
    await expect(page.locator('html')).toHaveClass(/dark/);

    await themeToggle.click();
    await expect(page.locator('html')).not.toHaveClass(/dark/);
  });

  for (const vp of VIEWPORTS) {
    test(`renders /extensions cleanly at ${vp.name} (${vp.width}x${vp.height}) without horizontal overflow`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/extensions');
      await expect(page.locator('h1')).toBeVisible();

      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
      expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 2);
    });
  }
});
