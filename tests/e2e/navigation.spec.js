import { test, expect } from '@playwright/test';

test.describe('Navigation, Theme Toggle & Core Page Traversal', () => {
  test('navigates to Features, Architecture, Blog, Announcements, Changelog, and Community pages', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('link', { name: 'Features' }).first().click();
    await expect(page).toHaveURL(/\/features$/);
    await expect(page.locator('h1')).toContainText(/guardrails you control/i);

    await page.getByRole('link', { name: 'Architecture' }).first().click();
    await expect(page).toHaveURL(/\/architecture$/);
    await expect(page.locator('h1')).toContainText(/One core runtime/i);

    await page.getByRole('link', { name: 'Blog' }).first().click();
    await expect(page).toHaveURL(/\/blog$/);
    await expect(page.locator('h1')).toContainText(/Notes from the workbench/i);

    await page.getByRole('link', { name: 'Announcements' }).first().click();
    await expect(page).toHaveURL(/\/announcements$/);
    await expect(page.locator('h1')).toContainText(/Announcements/i);

    await page.getByRole('link', { name: 'Changelog' }).first().click();
    await expect(page).toHaveURL(/\/changelog$/);
    await expect(page.locator('h1')).toContainText(/Changelog/i);

    await page.getByRole('link', { name: 'Community' }).first().click();
    await expect(page).toHaveURL(/\/community$/);
    await expect(page.locator('h1')).toContainText(/Engineered openly/i);
  });

  test('opens the detailed About M31A page from the footer', async ({ page }) => {
    await page.goto('/');
    await page.locator('footer').getByRole('link', { name: 'About M31A' }).click();
    await expect(page).toHaveURL(/\/about$/);
    await expect(page.locator('h1')).toContainText(/engineering agent/i);
  });

  test('toggles dark mode theme and persists in localStorage', async ({ page }) => {
    await page.goto('/');

    const themeToggle = page.locator('button[title*="Theme"]:visible').first();
    await expect(themeToggle).toBeVisible({ timeout: 10000 });

    await themeToggle.click();
    await expect(page.locator('html')).toHaveClass(/dark/);

    const saved = await page.evaluate(() => localStorage.getItem('m31a-theme'));
    expect(saved).toBe('dark');

    await themeToggle.click();
    await expect(page.locator('html')).not.toHaveClass(/dark/);

    const savedLight = await page.evaluate(() => localStorage.getItem('m31a-theme'));
    expect(savedLight).toBe('light');
  });
});
