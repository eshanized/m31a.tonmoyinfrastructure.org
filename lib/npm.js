/**
 * npm download statistics and package metadata for the m31a package.
 *
 * The npm downloads API only starts reporting a package after its first full
 * tracking period, so an honest "stats pending" fallback is part of the
 * contract — never invent a count.
 */

const NPM_DOWNLOADS_API = 'https://api.npmjs.org/downloads/point/last-month/m31a';
const NPM_REGISTRY_LATEST_API = 'https://registry.npmjs.org/m31a/latest';

export const FALLBACK_NPM_DOWNLOADS = {
  downloads: null,
  period: 'last-month',
  available: false,
  source: 'npm',
};

function normalizeDownloads(payload) {
  if (!payload || typeof payload !== 'object') return FALLBACK_NPM_DOWNLOADS;
  if (typeof payload.downloads !== 'number' || !Number.isFinite(payload.downloads)) {
    return FALLBACK_NPM_DOWNLOADS;
  }
  return {
    downloads: payload.downloads,
    period: 'last-month',
    available: true,
    source: 'npm',
    start: payload.start || null,
    end: payload.end || null,
  };
}

function getFetchOptions(client = false) {
  if (client) {
    return { headers: { Accept: 'application/json' }, cache: 'no-store' };
  }
  return { headers: { Accept: 'application/json' }, next: { revalidate: 3600 } };
}

/**
 * Fetch last-month npm downloads with a one-hour revalidation window.
 * Returns available:false when npm has no data yet (404 / too new).
 */
export async function getNpmDownloads() {
  try {
    const res = await fetch(NPM_DOWNLOADS_API, getFetchOptions(false));

    if (!res.ok) return FALLBACK_NPM_DOWNLOADS;

    return normalizeDownloads(await res.json());
  } catch {
    return FALLBACK_NPM_DOWNLOADS;
  }
}

/**
 * Fetch latest published version string from the npm registry.
 * Returns null when unreachable or malformed.
 */
export async function getNpmLatestVersion({ client = false } = {}) {
  try {
    const res = await fetch(NPM_REGISTRY_LATEST_API, getFetchOptions(client));
    if (!res.ok) return null;
    const data = await res.json();
    if (!data || typeof data.version !== 'string' || !data.version.trim()) {
      return null;
    }
    return data.version.trim();
  } catch {
    return null;
  }
}

/**
 * Browser-safe live fetch for npm downloads; returns null on error so
 * valid build-time counts are preserved when offline or blocked.
 */
export async function fetchLiveNpmDownloads() {
  try {
    const res = await fetch(NPM_DOWNLOADS_API, getFetchOptions(true));
    if (!res.ok) return null;
    const normalized = normalizeDownloads(await res.json());
    return normalized.available ? normalized : null;
  } catch {
    return null;
  }
}

/** Human-readable label for the hero. Keeps the fallback honest. */
export function formatDownloadLabel(stats) {
  if (!stats || !stats.available || typeof stats.downloads !== 'number') {
    return 'npm downloads · stats pending';
  }
  return `${new Intl.NumberFormat('en-US').format(stats.downloads)} downloads / month on npm`;
}
