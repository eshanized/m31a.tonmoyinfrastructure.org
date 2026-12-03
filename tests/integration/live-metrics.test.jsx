import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { LiveMetricsProvider, useLiveMetrics } from '@/components/providers/LiveMetricsProvider';
import { formatDownloadLabel } from '@/lib/npm';

function MetricsProbe() {
  const { repoMetrics, version, npmDownloads, npmVersion, latestRelease } = useLiveMetrics();
  return (
    <div>
      <span data-testid="version">{version}</span>
      <span data-testid="stars">{repoMetrics.stargazers_count}</span>
      <span data-testid="issues">{repoMetrics.open_issues_count}</span>
      <span data-testid="downloads">{formatDownloadLabel(npmDownloads)}</span>
      <span data-testid="npm-version">{npmVersion}</span>
      <span data-testid="release-tag">{latestRelease.tag_name}</span>
    </div>
  );
}

const INITIAL_DATA = {
  repoMetrics: { stargazers_count: 12, forks_count: 2, open_issues_count: 0 },
  latestRelease: { tag_name: 'v0.2.0', name: 'v0.2.0', published_at: '2026-11-30T06:03:37Z', body: '', assets: [] },
  version: '0.2.0',
  releases: [{ version: 'v0.2.0', tag_name: 'v0.2.0', name: 'v0.2.0', date: 'November 30, 2026', highlights: [] }],
  npmDownloads: { downloads: null, available: false, period: 'last-month', source: 'npm' },
  npmVersion: '0.2.0',
};

describe('LiveMetricsProvider', () => {
  beforeEach(() => {
    sessionStorage.clear();
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders build-time initial data immediately and updates live from GitHub & npm APIs', async () => {
    globalThis.fetch = vi.fn(async (url) => {
      if (url.includes('/repos/eshanized/M31A/releases')) {
        return {
          ok: true,
          json: async () => [
            {
              tag_name: 'v0.2.5',
              name: 'v0.2.5',
              published_at: '2026-12-04T00:00:00Z',
              html_url: 'https://github.com/eshanized/M31A/releases/tag/v0.2.5',
              body: '* feat: live updates',
              assets: [],
              draft: false,
              prerelease: false,
            },
          ],
        };
      }
      if (url.includes('/repos/eshanized/M31A')) {
        return {
          ok: true,
          json: async () => ({ stargazers_count: 99, forks_count: 11, open_issues_count: 4 }),
        };
      }
      if (url.includes('api.npmjs.org')) {
        return {
          ok: true,
          json: async () => ({ downloads: 1500, start: '2026-11-04', end: '2026-12-03' }),
        };
      }
      if (url.includes('registry.npmjs.org')) {
        return {
          ok: true,
          json: async () => ({ version: '0.2.5' }),
        };
      }
      return { ok: false, status: 404 };
    });

    render(
      <LiveMetricsProvider initialData={INITIAL_DATA}>
        <MetricsProbe />
      </LiveMetricsProvider>,
    );

    // Initial render matches build-time values
    expect(screen.getByTestId('version')).toHaveTextContent('0.2.0');
    expect(screen.getByTestId('stars')).toHaveTextContent('12');

    // Hydrates to live values
    await waitFor(() => {
      expect(screen.getByTestId('version')).toHaveTextContent('0.2.5');
    });
    expect(screen.getByTestId('stars')).toHaveTextContent('99');
    expect(screen.getByTestId('issues')).toHaveTextContent('4');
    expect(screen.getByTestId('downloads')).toHaveTextContent('1,500 downloads / month on npm');
    expect(screen.getByTestId('npm-version')).toHaveTextContent('0.2.5');
    expect(screen.getByTestId('release-tag')).toHaveTextContent('v0.2.5');
  });

  it('preserves initial build-time values when live API requests fail', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({ ok: false, status: 403 });

    render(
      <LiveMetricsProvider initialData={INITIAL_DATA}>
        <MetricsProbe />
      </LiveMetricsProvider>,
    );

    await waitFor(() => {
      expect(globalThis.fetch).toHaveBeenCalled();
    });

    expect(screen.getByTestId('version')).toHaveTextContent('0.2.0');
    expect(screen.getByTestId('stars')).toHaveTextContent('12');
    expect(screen.getByTestId('downloads')).toHaveTextContent('npm downloads · stats pending');
  });
});
