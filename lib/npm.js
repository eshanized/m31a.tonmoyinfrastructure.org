/**
 * npm download statistics for the m31a package.
 *
 * npm exposes rolling 7/30-day totals and date-range queries, but limits
 * historical queries to 18 months. "Lifetime" is only used when the package's
 * first-published date falls inside that supported window.
 */

const NPM_DOWNLOADS_API = 'https://api.npmjs.org/downloads/point';
const NPM_REGISTRY_API = 'https://registry.npmjs.org/m31a';
const NPM_REGISTRY_LATEST_API = 'https://registry.npmjs.org/m31a/latest';

export const FALLBACK_NPM_DOWNLOADS = {
  downloads: null,
  period: 'last-month',
  available: false,
  source: 'npm',
};

export const FALLBACK_NPM_DOWNLOAD_STATS = {
  weekly: { downloads: null, available: false, period: 'last-week', source: 'npm' },
  monthly: FALLBACK_NPM_DOWNLOADS,
  lifetime: { downloads: null, available: false, period: 'lifetime', source: 'npm', label: 'lifetime' },
};

function getFetchOptions(client = false) {
  return client
    ? { headers: { Accept: 'application/json' }, cache: 'no-store' }
    : { headers: { Accept: 'application/json' }, next: { revalidate: 3600 } };
}

function normalizePoint(payload, period, label = period) {
  if (!payload || typeof payload.downloads !== 'number' || !Number.isFinite(payload.downloads)) {
    return { downloads: null, available: false, period, source: 'npm' };
  }
  return {
    downloads: payload.downloads,
    available: true,
    period,
    source: 'npm',
    label,
    start: payload.start || null,
    end: payload.end || null,
  };
}

async function fetchJson(url, client = false) {
  const res = await fetch(url, getFetchOptions(client));
  if (!res.ok) return null;
  return res.json();
}

function utcDate(date) {
  return date.toISOString().slice(0, 10);
}

function subtractMonths(date, months) {
  const result = new Date(date);
  const day = result.getUTCDate();
  result.setUTCDate(1);
  result.setUTCMonth(result.getUTCMonth() - months);
  const lastDay = new Date(Date.UTC(result.getUTCFullYear(), result.getUTCMonth() + 1, 0)).getUTCDate();
  result.setUTCDate(Math.min(day, lastDay));
  return result;
}

async function getFirstPublishedDate(client = false) {
  try {
    const metadata = await fetchJson(NPM_REGISTRY_API, client);
    const created = metadata?.time?.created;
    if (typeof created !== 'string') return null;
    const date = new Date(created);
    return Number.isNaN(date.getTime()) ? null : utcDate(date);
  } catch {
    return null;
  }
}

async function fetchPoint(period, client = false) {
  try {
    const payload = await fetchJson(`${NPM_DOWNLOADS_API}/${period}/m31a`, client);
    return normalizePoint(payload, period);
  } catch {
    return { downloads: null, available: false, period, source: 'npm' };
  }
}

async function fetchLifetime(client = false) {
  const period = 'lifetime';
  try {
    const [firstPublished, now] = await Promise.all([
      getFirstPublishedDate(client),
      Promise.resolve(new Date()),
    ]);
    if (!firstPublished) {
      return { downloads: null, available: false, period, source: 'npm', label: 'lifetime' };
    }

    // npm's range API retains at most 18 months of daily download history.
    const earliestSupported = utcDate(subtractMonths(now, 18));
    const start = firstPublished < earliestSupported ? earliestSupported : firstPublished;
    const end = utcDate(new Date(Date.now() - 24 * 60 * 60 * 1000));
    if (start > end) {
      return { downloads: 0, available: true, period, source: 'npm', label: 'lifetime', start, end };
    }

    const payload = await fetchJson(
      `${NPM_DOWNLOADS_API}/${start}:${end}/m31a`,
      client,
    );
    const label = firstPublished < earliestSupported ? 'last 18 months' : 'lifetime';
    return normalizePoint(payload, period, label);
  } catch {
    return { downloads: null, available: false, period, source: 'npm', label: 'lifetime' };
  }
}

/** Fetch rolling weekly/monthly totals and the available all-time history. */
export async function getNpmDownloadStats() {
  const [weekly, monthly, lifetime] = await Promise.all([
    fetchPoint('last-week'),
    fetchPoint('last-month'),
    fetchLifetime(),
  ]);
  return { weekly, monthly, lifetime };
}

/** Backwards-compatible monthly statistic used by existing site consumers. */
export async function getNpmDownloads() {
  return fetchPoint('last-month');
}

/** Fetch latest published version string from the npm registry. */
export async function getNpmLatestVersion({ client = false } = {}) {
  try {
    const data = await fetchJson(NPM_REGISTRY_LATEST_API, client);
    if (!data || typeof data.version !== 'string' || !data.version.trim()) return null;
    return data.version.trim();
  } catch {
    return null;
  }
}

/** Browser-safe live fetch; null means preserve the last known state. */
export async function fetchLiveNpmDownloadStats() {
  try {
    const stats = await getNpmDownloadStatsClient();
    return stats;
  } catch {
    return null;
  }
}

async function getNpmDownloadStatsClient() {
  const [weekly, monthly, lifetime] = await Promise.all([
    fetchPoint('last-week', true),
    fetchPoint('last-month', true),
    fetchLifetime(true),
  ]);
  return { weekly, monthly, lifetime };
}

/** Backwards-compatible browser helper. */
export async function fetchLiveNpmDownloads() {
  const stats = await fetchPoint('last-month', true);
  return stats.available ? stats : null;
}

/** Human-readable label for the legacy monthly display. */
export function formatDownloadLabel(stats) {
  if (!stats || !stats.available || typeof stats.downloads !== 'number') {
    return 'npm downloads · stats pending';
  }
  return `${new Intl.NumberFormat('en-US').format(stats.downloads)} downloads / month on npm`;
}

/** Compact, locale-aware count for the hero metrics. */
export function formatDownloadCount(stats) {
  if (!stats || !stats.available || typeof stats.downloads !== 'number') return '—';
  return new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 })
    .format(stats.downloads);
}
