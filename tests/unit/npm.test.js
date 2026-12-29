import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import {
  getNpmDownloads,
  getNpmDownloadStats,
  getNpmLatestVersion,
  fetchLiveNpmDownloads,
  formatDownloadLabel,
  FALLBACK_NPM_DOWNLOADS,
} from '@/lib/npm';

describe('npm download statistics', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('falls back honestly when npm has no stats yet (404)', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 404,
      json: async () => ({ error: 'package not found or too new' }),
    });

    const stats = await getNpmDownloads();
    expect(stats).toEqual(FALLBACK_NPM_DOWNLOADS);
    expect(formatDownloadLabel(stats)).toBe('npm downloads · stats pending');
  });

  it('falls back honestly when the network fails', async () => {
    globalThis.fetch = vi.fn().mockRejectedValue(new Error('Network error'));

    const stats = await getNpmDownloads();
    expect(stats.available).toBe(false);
    expect(stats.downloads).toBeNull();
  });

  it('maps successful npm API responses and formats the count', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ downloads: 12345, start: '2026-11-01', end: '2026-11-30' }),
    });

    const stats = await getNpmDownloads();
    expect(stats).toMatchObject({ downloads: 12345, available: true, period: 'last-month' });
    expect(formatDownloadLabel(stats)).toBe('12,345 downloads / month on npm');
  });

  it('rejects malformed payloads', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ error: 'bad payload' }),
    });

    const stats = await getNpmDownloads();
    expect(stats).toEqual(FALLBACK_NPM_DOWNLOADS);
  });

  it('fetches latest npm version and handles errors gracefully', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ version: '0.2.2' }),
    });
    expect(await getNpmLatestVersion({ client: true })).toBe('0.2.2');

    globalThis.fetch = vi.fn().mockRejectedValue(new Error('offline'));
    expect(await getNpmLatestVersion({ client: true })).toBeNull();
  });


  it('returns weekly, monthly and lifetime npm metrics from supported date ranges', async () => {
    const firstPublished = new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    globalThis.fetch = vi.fn(async (url) => ({
      ok: true,
      status: 200,
      json: async () => url.includes('registry.npmjs.org/m31a')
        ? { time: { created: `${firstPublished}T00:00:00.000Z` } }
        : { downloads: 321, start: firstPublished, end: '2026-12-28' },
    }));

    const stats = await getNpmDownloadStats();
    expect(stats.weekly).toMatchObject({ downloads: 321, available: true, period: 'last-week' });
    expect(stats.monthly).toMatchObject({ downloads: 321, available: true, period: 'last-month' });
    expect(stats.lifetime).toMatchObject({ downloads: 321, available: true, period: 'lifetime', label: 'lifetime' });
    expect(globalThis.fetch).toHaveBeenCalledWith(
      expect.stringContaining(`downloads/point/${firstPublished}:`),
      expect.any(Object),
    );
  });

  it('returns null from fetchLiveNpmDownloads when stats are unavailable', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({ ok: false, status: 404 });
    expect(await fetchLiveNpmDownloads()).toBeNull();
  });
});
