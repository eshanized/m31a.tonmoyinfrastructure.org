import { test, expect } from '@playwright/test';

test.describe('M31A Homepage & Interactive Elements', () => {
  test('loads homepage with correct title, metadata and hero headline', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle(/M31A — Terminal AI Coding Agent/i);

    const heading = page.locator('h1');
    await expect(heading).toContainText(/One file\\.\\s*Many consequences\\./i/i);

    const getStartedBtn = page.getByRole('link', { name: /get started/i }).first();
    await expect(getStartedBtn).toBeVisible();
    await expect(getStartedBtn).toHaveAttribute('href', '/getting-started');

    const introVideo = page.locator('video[aria-label="M31A product walkthrough video"]').first();
    await expect(introVideo).toBeVisible();

    const hallOfFame = page.locator('#hall-of-fame');
    await expect(hallOfFame).toBeVisible();
    await expect(hallOfFame.getByRole('heading', { name: 'Hall of Fame' })).toBeVisible();
  });

  test('switches the impact atlas between dependency, coverage and execution views', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', { name: /Test reach/i }).click();
    await expect(page.getByRole('heading', { name: /See which checks cover the change/i })).toBeVisible();

    await page.getByRole('button', { name: /Execution path/i }).click();
    await expect(page.getByRole('heading', { name: /Keep the agent inside the guardrails/i })).toBeVisible();
  });

  test('switches OS download targets in hero binary dock', async ({ page }) => {
    await page.goto('/');

    const osGroup = page.getByRole('group', { name: /Select operating system/i });

    const windowsBtn = osGroup.getByRole('button', { name: /^Windows$/i });
    await windowsBtn.click();
    await expect(page.locator('a[href*=".exe"]').first()).toBeVisible();

    const macBtn = osGroup.getByRole('button', { name: /^macOS$/i });
    await macBtn.click();
    await expect(page.locator('a[href*=".dmg"]').first()).toBeVisible();

    const linuxBtn = osGroup.getByRole('button', { name: /^Linux$/i });
    await linuxBtn.click();
    await expect(page.locator('a[href*=".deb"]').first()).toBeVisible();
    await expect(page.locator('a[href*=".pkg.tar.zst"]').first()).toBeVisible();
    await expect(page.locator('a[href*="SHA256SUMS"]').first()).toBeVisible();
  });

  test('interacts with the agent loop workflow nodes', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('text=Phase 01')).toBeVisible();

    const planBtn = page.getByRole('button', { name: /03 Planning/i });
    await planBtn.scrollIntoViewIfNeeded();
    await planBtn.click();
    await expect(page.locator('text=Phase 03')).toBeVisible();
  });

  test('interacts with security defense-in-depth gates', async ({ page }) => {
    await page.goto('/');

    const sandboxBtn = page.getByRole('button', { name: /Container Sandbox/i });
    await sandboxBtn.scrollIntoViewIfNeeded();
    await sandboxBtn.click();
    await expect(page.locator('text=Docker · Podman · LXC').first()).toBeVisible();
  });
});
