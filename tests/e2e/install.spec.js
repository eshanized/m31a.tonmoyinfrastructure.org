import { test, expect } from '@playwright/test';

test.describe('Official Installer Page & Script Endpoints', () => {
  test('serves raw install.sh, install.ps1, and install.cmd without HTML fallback', async ({ request }) => {
    const shRes = await request.get('/install.sh');
    expect(shRes.status()).toBe(200);
    const shBody = await shRes.text();
    expect(shBody.startsWith('#!/usr/bin/env bash')).toBe(true);
    expect(shBody).not.toContain('<!DOCTYPE html');
    expect(shBody).toContain('SHA256SUMS.txt');

    const psRes = await request.get('/install.ps1');
    expect(psRes.status()).toBe(200);
    const psBody = await psRes.text();
    expect(psBody).toContain('Get-FileHash');
    expect(psBody).not.toContain('<!DOCTYPE html');

    const cmdRes = await request.get('/install.cmd');
    expect(cmdRes.status()).toBe(200);
    const cmdBody = await cmdRes.text();
    expect(cmdBody.startsWith('@echo off')).toBe(true);
    expect(cmdBody).toContain('https://m31a.tonmoyinfrastructure.org/install.ps1');
    expect(cmdBody).not.toContain('<!DOCTYPE html');
  });

  test('renders /install with platform switching and Windows-first command accuracy', async ({ page }) => {
    await page.goto('/install');
    await expect(page).toHaveTitle(/Install M31A/i);
    await expect(page.getByRole('heading', { name: /Install M31A on your platform/i })).toBeVisible();

    const platformGroup = page.getByRole('group', { name: /Select installation platform/i });

    await platformGroup.getByRole('button', { name: /^Windows$/i }).click();
    await expect(
      page.locator('code', { hasText: 'irm https://m31a.tonmoyinfrastructure.org/install.ps1 | iex' }).first(),
    ).toBeVisible();
    await expect(
      page.locator('code', { hasText: 'install.cmd' }).first(),
    ).toBeVisible();

    await platformGroup.getByRole('button', { name: /^WSL$/i }).click();
    await expect(
      page.locator('code', { hasText: 'curl -fsSL https://m31a.tonmoyinfrastructure.org/install.sh | bash' }).first(),
    ).toBeVisible();

    await platformGroup.getByRole('button', { name: /^macOS$/i }).click();
    await expect(page.locator('text=Apple Silicon (arm64), Intel (x86_64)').first()).toBeVisible();

    await platformGroup.getByRole('button', { name: /^Linux$/i }).click();
    await expect(page.locator('text=glibc >= 2.28').first()).toBeVisible();

    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
    expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 2);
  });

  test('links from homepage hero download dock to /install', async ({ page }) => {
    await page.goto('/');
    const installLink = page.getByRole('link', { name: /All install options/i });
    await expect(installLink).toBeVisible();
    await expect(installLink).toHaveAttribute('href', '/install');
  });
});
