import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import {
  getLatestRelease,
  getLatestVersion,
  getChangelog,
  getRepoMetrics,
  getRecentReleases,
  extractHighlightsFromBody,
  fetchLiveRepoMetrics,
  fetchLiveReleases,
  FALLBACK_RELEASE,
  FALLBACK_REPO_DATA,
  FALLBACK_CHANGELOG,
  normalizeContributors,
  fetchLiveContributors,
} from '@/lib/github';

describe('GitHub Integration Module', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('provides reliable fallback data when fetch fails', async () => {
    globalThis.fetch = vi.fn().mockRejectedValue(new Error('Network error'));

    const release = await getLatestRelease();
    expect(release).toBeDefined();
    expect(release.tag_name).toBe(FALLBACK_RELEASE.tag_name);
    expect(release.assets.length).toBeGreaterThan(0);

    const version = await getLatestVersion();
    expect(version).toBe(FALLBACK_RELEASE.tag_name.replace(/^v/, ''));

    const changelog = await getChangelog();
    expect(Array.isArray(changelog)).toBe(true);
    expect(changelog.length).toBe(FALLBACK_CHANGELOG.length);

    const metrics = await getRepoMetrics();
    expect(metrics).toBeDefined();
    expect(metrics.stargazers_count).toBe(FALLBACK_REPO_DATA.stargazers_count);
  });

  it('provides reliable fallback data when API returns 404 or 403 rate limit', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 403,
      json: async () => ({ message: 'API rate limit exceeded' }),
    });

    const release = await getLatestRelease();
    expect(release.tag_name).toBe(FALLBACK_RELEASE.tag_name);

    const metrics = await getRepoMetrics();
    expect(metrics.stargazers_count).toBe(FALLBACK_REPO_DATA.stargazers_count);
  });

  it('correctly maps successful GitHub API responses', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({
        tag_name: 'v0.1.14',
        name: 'v0.1.14 Test Release',
        published_at: '2026-11-06T00:00:00Z',
        html_url: 'https://github.com/eshanized/M31A/releases/tag/v0.1.14',
        body: '### Highlights\n- Feature A\n- Feature B',
        assets: [{ name: 'm31a-test.tar.gz', size: 1000, download_count: 50 }],
      }),
    });

    const release = await getLatestRelease();
    expect(release.tag_name).toBe('v0.1.14');
    expect(release.name).toBe('v0.1.14 Test Release');
    expect(release.assets).toHaveLength(1);

    const version = await getLatestVersion();
    expect(version).toBe('0.1.14');
  });

  it('handles getRecentReleases with graceful fallback list', async () => {
    globalThis.fetch = vi.fn().mockRejectedValue(new Error('Network offline'));

    const list = await getRecentReleases();
    expect(Array.isArray(list)).toBe(true);
    expect(list.length).toBeGreaterThan(0);
    expect(list[0].tag_name).toBe(FALLBACK_RELEASE.tag_name);
  });

  it('extracts both dash and asterisk bullets from release notes', () => {
    const body = "## What's Changed\n* fix: first change\n- feat: second change\n";
    expect(extractHighlightsFromBody(body)).toEqual(['fix: first change', 'feat: second change']);
  });

  it('retries without Authorization when GITHUB_TOKEN is rejected for public repo', async () => {
    const prevToken = process.env.GITHUB_TOKEN;
    process.env.GITHUB_TOKEN = 'scoped-token';

    globalThis.fetch = vi
      .fn()
      .mockResolvedValueOnce({ ok: false, status: 403, json: async () => ({}) })
      .mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: async () => ({ stargazers_count: 42, forks_count: 5, open_issues_count: 1 }),
      });

    try {
      const metrics = await getRepoMetrics();
      expect(metrics.stargazers_count).toBe(42);
      expect(globalThis.fetch).toHaveBeenCalledTimes(2);
      expect(globalThis.fetch.mock.calls[0][1].headers.Authorization).toBe('Bearer scoped-token');
      expect(globalThis.fetch.mock.calls[1][1].headers.Authorization).toBeUndefined();
    } finally {
      if (prevToken === undefined) {
        delete process.env.GITHUB_TOKEN;
      } else {
        process.env.GITHUB_TOKEN = prevToken;
      }
    }
  });

  it('normalizes named contributors and excludes bot accounts', () => {
    const contributors = normalizeContributors(
      [
        { login: 'alice', type: 'User', avatar_url: 'https://avatars.githubusercontent.com/u/1', contributions: 8 },
        { login: 'deploy-service', type: 'Bot', contributions: 100 },
        { login: 'github-actions[bot]', type: 'User', contributions: 20 },
        { login: 'profile-bot', type: 'User', contributions: 4 },
        { login: 'bob', type: 'User', contributions: 3 },
      ],
      {
        alice: { type: 'User', name: 'Alice Example', bio: 'Builds reliable software.' },
        'profile-bot': { type: 'Bot', name: 'Automation' },
        bob: { type: 'User', name: '' },
      },
    );

    expect(contributors.map((contributor) => contributor.login)).toEqual(['alice', 'bob']);
    expect(contributors[0]).toMatchObject({
      name: 'Alice Example',
      bio: 'Builds reliable software.',
      contributions: 8,
      profile_url: 'https://github.com/alice',
    });
    expect(contributors[1].name).toBe('bob');
  });

  it('fetches the repository contributor list, enriches profiles, and caches the result', async () => {
    localStorage.removeItem('m31a:github:contributors:v1');

    globalThis.fetch = vi.fn(async (url) => {
      const requestUrl = String(url);
      if (requestUrl.includes('/contributors?')) {
        return {
          ok: true,
          status: 200,
          json: async () => [
            {
              login: 'ada',
              type: 'User',
              avatar_url: 'https://avatars.githubusercontent.com/u/2',
              contributions: 7,
            },
            {
              login: 'github-actions[bot]',
              type: 'Bot',
              contributions: 99,
            },
          ],
        };
      }

      if (requestUrl.endsWith('/users/ada')) {
        return {
          ok: true,
          status: 200,
          json: async () => ({
            login: 'ada',
            type: 'User',
            name: 'Ada Lovelace',
            bio: 'Computing pioneer.',
            avatar_url: 'https://avatars.githubusercontent.com/u/2',
          }),
        };
      }

      return { ok: false, status: 404, json: async () => ({}) };
    });

    const contributors = await fetchLiveContributors();
    expect(contributors).toHaveLength(1);
    expect(contributors[0]).toMatchObject({
      login: 'ada',
      name: 'Ada Lovelace',
      bio: 'Computing pioneer.',
      contributions: 7,
    });
    expect(globalThis.fetch).toHaveBeenCalledTimes(2);

    const cached = await fetchLiveContributors();
    expect(cached).toEqual(contributors);
    expect(globalThis.fetch).toHaveBeenCalledTimes(2);
  });

  it('returns null from live fetchers when rate-limited so build-time data is preserved', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({ ok: false, status: 403, json: async () => ({}) });

    expect(await fetchLiveRepoMetrics()).toBeNull();
    expect(await fetchLiveReleases()).toBeNull();
  });
});
