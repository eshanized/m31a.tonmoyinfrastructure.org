import { test, expect } from '@playwright/test';

test.describe('M31A Homepage & Interactive Elements', () => {
  test('loads homepage with correct title, metadata and hero headline', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle(/M31A — Agentic Coding Terminal/i);

    // Hero headline and subheadline
    const heading = page.locator('h1');
    await expect(heading).toContainText(/Engineering beyond assistance/i);

    // Primary CTA
    const getStartedBtn = page.getByRole('link', { name: /get started/i }).first();
    await expect(getStartedBtn).toBeVisible();
    await expect(getStartedBtn).toHaveAttribute('href', '/features');
  });

  test('switches demonstration tabs in hero terminal demo', async ({ page }) => {
    await page.goto('/');

    // Click Headless & JSON tab
    const headlessTab = page.getByRole('button', { name: /headless & json/i });
    await expect(headlessTab).toBeVisible();
    await headlessTab.scrollIntoViewIfNeeded();
    await headlessTab.click();
    await expect(page.locator('text=Headless run complete')).toBeVisible();

    // Click Worktree & Sandbox tab
    const isolationTab = page.getByRole('button', { name: /worktree & sandbox/i });
    await isolationTab.scrollIntoViewIfNeeded();
    await isolationTab.click();
    await expect(page.locator('text=Isolation boundaries active')).toBeVisible();

    // Click Captured TUI tab
    const tuiTab = page.getByRole('button', { name: /captured tui/i });
    await tuiTab.scrollIntoViewIfNeeded();
    await tuiTab.click();
    await expect(page.locator('img[alt*="Ink terminal UI"]')).toBeVisible();
  });

  test('interacts with the agent loop workflow nodes', async ({ page }) => {
    await page.goto('/');

    // Step 01 default
    await expect(page.locator('text=Phase 01')).toBeVisible();

    // Click Step 03 Planning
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
