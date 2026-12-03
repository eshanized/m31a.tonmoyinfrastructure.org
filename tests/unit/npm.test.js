import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import {
  getNpmDownloads,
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

  it('returns null from fetchLiveNpmDownloads when stats are unavailable', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({ ok: false, status: 404 });
    expect(await fetchLiveNpmDownloads()).toBeNull();
  });
});
