import { test, expect } from '@playwright/test';

test.describe('M31A Homepage & Interactive Elements', () => {
  test('loads homepage with correct title, metadata and hero headline', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle(/M31A — Terminal AI Coding Agent/i);

    const heading = page.locator('h1');
    await expect(heading).toContainText(/Terminal AI coding agent/i);

    const getStartedBtn = page.getByRole('link', { name: /get started/i }).first();
    await expect(getStartedBtn).toBeVisible();
    await expect(getStartedBtn).toHaveAttribute('href', '/features');

    const introVideo = page.locator('video[aria-label="M31A product walkthrough video"]').first();
    await expect(introVideo).toBeVisible();
  });

  test('switches demonstration tabs in hero terminal demo', async ({ page }) => {
    await page.goto('/');

    const impactTab = page.getByRole('button', { name: /m31a impact/i });
    await impactTab.scrollIntoViewIfNeeded();
    await impactTab.click();
    await expect(page.locator('text=SemanticDependencyGraph')).toBeVisible();

    const remoteTab = page.getByRole('button', { name: /telegram remote/i });
    await remoteTab.scrollIntoViewIfNeeded();
    await remoteTab.click();
    await expect(page.locator('text=Telegram Remote Assistant').first()).toBeVisible();

    const headlessTab = page.getByRole('button', { name: /headless & json/i });
    await headlessTab.scrollIntoViewIfNeeded();
    await headlessTab.click();
    await expect(page.locator('text=Headless run complete')).toBeVisible();

    const isolationTab = page.getByRole('button', { name: /worktree & sandbox/i });
    await isolationTab.scrollIntoViewIfNeeded();
    await isolationTab.click();
    await expect(page.locator('text=Isolation boundaries active')).toBeVisible();

    const tuiTab = page.getByRole('button', { name: /captured tui/i });
    await tuiTab.scrollIntoViewIfNeeded();
    await tuiTab.click();
    await expect(page.locator('img[alt*="Ink terminal UI"]')).toBeVisible();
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
