import { test, expect } from '@playwright/test';

test.describe('M31A Homepage & Interactive Elements', () => {
  test('loads homepage with the current title and hero headline', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle(/M31A — Open-Source AI Coding Agent for the Terminal/i);
    await expect(page.locator('#hero-title')).toContainText(/Agentic coding in your terminal/i);

    const getStartedBtn = page.getByRole('link', { name: /get started/i }).first();
    await expect(getStartedBtn).toBeVisible();
    await expect(getStartedBtn).toHaveAttribute('href', '/features');
  });

  test('presents the workflow overview without terminal emulation in the hero', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('region', { name: /M31A workflow overview/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Understand the codebase/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Verify and checkpoint/i })).toBeVisible();
    await expect(page.locator('#hero .terminal-window')).toHaveCount(0);
    await expect(page.locator('#hero').getByRole('button', { name: /interactive tui|headless & json|captured tui/i })).toHaveCount(0);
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
