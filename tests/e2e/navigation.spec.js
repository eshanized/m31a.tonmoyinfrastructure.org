import { test, expect } from '@playwright/test';

async function followPrimaryNavigation(page, label) {
  const menuTrigger = page.getByRole('button', { name: /open navigation menu/i });
  if (await menuTrigger.isVisible()) {
    await menuTrigger.click();
    await page.getByRole('dialog', { name: /mobile navigation/i })
      .getByRole('link', { name: label, exact: true })
      .click();
    return;
  }
  await page.getByRole('link', { name: label, exact: true }).first().click();
}

test.describe('Navigation, Theme Toggle & Core Page Traversal', () => {
  test('navigates through the primary pages on desktop and mobile', async ({ page }) => {
    await page.goto('/');
    await followPrimaryNavigation(page, 'Features');
    await expect(page).toHaveURL(/\/features$/);
    await expect(page.locator('h1')).toContainText(/guardrails you control/i);

    await followPrimaryNavigation(page, 'Extensions');
    await expect(page).toHaveURL(/\/extensions$/);
    await expect(page.locator('h1')).toContainText(/M31A extensions/i);

    await followPrimaryNavigation(page, 'Architecture');
    await expect(page).toHaveURL(/\/architecture$/);
    await expect(page.locator('h1')).toContainText(/One core runtime/i);

    await followPrimaryNavigation(page, 'Blog');
    await expect(page).toHaveURL(/\/blog$/);
    await expect(page.locator('h1')).toContainText(/Engineering,\s*in the open/i);

    await followPrimaryNavigation(page, 'Announcements');
    await expect(page).toHaveURL(/\/announcements$/);
    await expect(page.locator('h1')).toContainText(/Announcements/i);

    await followPrimaryNavigation(page, 'Changelog');
    await expect(page).toHaveURL(/\/changelog$/);
    await expect(page.locator('h1')).toContainText(/Changelog/i);

    await followPrimaryNavigation(page, 'Community');
    await expect(page).toHaveURL(/\/community$/);
    await expect(page.locator('h1')).toContainText(/Engineered openly/i);
  });

  test('opens and uses the mobile navigation at narrow viewport widths', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    const menuTrigger = page.getByRole('button', { name: /open navigation menu/i });
    await expect(menuTrigger).toBeVisible();
    await menuTrigger.click();
    const dialog = page.getByRole('dialog', { name: /mobile navigation/i });
    await expect(dialog).toBeVisible();
    await dialog.getByRole('link', { name: 'Features', exact: true }).click();
    await expect(page).toHaveURL(/\/features$/);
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
