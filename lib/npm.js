/**
 * npm download statistics for the m31a package.
 *
 * The npm downloads API only starts reporting a package after its first full
 * tracking period. m31a@0.2.0 was published very recently, so an honest
 * "stats pending" fallback is part of the contract — never invent a count.
 */

const NPM_DOWNLOADS_API = 'https://api.npmjs.org/downloads/point/last-month/m31a';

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

/**
 * Fetch last-month npm downloads with a one-hour revalidation window.
 * Returns available:false when npm has no data yet (404 / too new).
 */
export async function getNpmDownloads() {
  try {
    const res = await fetch(NPM_DOWNLOADS_API, {
      headers: { Accept: 'application/json' },
      next: { revalidate: 3600 },
    });

    if (!res.ok) return FALLBACK_NPM_DOWNLOADS;

    return normalizeDownloads(await res.json());
  } catch {
    return FALLBACK_NPM_DOWNLOADS;
  }
}

/** Human-readable label for the hero. Keeps the fallback honest. */
export function formatDownloadLabel(stats) {
  if (!stats || !stats.available || typeof stats.downloads !== 'number') {
    return 'npm downloads · stats pending';
  }
  return `${new Intl.NumberFormat('en-US').format(stats.downloads)} downloads / month on npm`;
}
