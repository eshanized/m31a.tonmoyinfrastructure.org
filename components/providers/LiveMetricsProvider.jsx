'use client';

import { createContext, useContext, useEffect, useRef, useState, useCallback } from 'react';
import {
  FALLBACK_CHANGELOG,
  FALLBACK_RELEASE,
  FALLBACK_REPO_DATA,
  fetchLiveReleases,
  fetchLiveRepoMetrics,
} from '@/lib/github';
import {
  FALLBACK_NPM_DOWNLOADS,
  FALLBACK_NPM_DOWNLOAD_STATS,
  fetchLiveNpmDownloadStats,
  getNpmLatestVersion,
} from '@/lib/npm';
import { siteConfig } from '@/lib/site-config';

const CACHE_KEY = 'm31a_live_metrics_v2';
const CACHE_TTL_MS = 3 * 60 * 1000;

const LiveMetricsContext = createContext(null);

function buildDefaultState(initialData = {}) {
  const latestRelease = initialData.latestRelease || FALLBACK_RELEASE;
  const version =
    initialData.version ||
    latestRelease?.tag_name?.replace(/^v/, '') ||
    siteConfig.version;
  const npmDownloadStats = initialData.npmDownloadStats || {
    ...FALLBACK_NPM_DOWNLOAD_STATS,
    monthly: initialData.npmDownloads || FALLBACK_NPM_DOWNLOADS,
  };

  return {
    repoMetrics: initialData.repoMetrics || FALLBACK_REPO_DATA,
    latestRelease,
    version,
    releases:
      Array.isArray(initialData.releases) && initialData.releases.length > 0
        ? initialData.releases
        : FALLBACK_CHANGELOG,
    npmDownloads: npmDownloadStats.monthly,
    npmDownloadStats,
    npmVersion: initialData.npmVersion || version,
  };
}

function readCachedMetrics(buildTag) {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    if (typeof parsed.timestamp !== 'number' || Date.now() - parsed.timestamp > CACHE_TTL_MS) {
      return null;
    }
    if (buildTag && parsed.buildTag && parsed.buildTag !== buildTag) return null;
    return parsed.data || null;
  } catch {
    return null;
  }
}

function writeCachedMetrics(data, buildTag) {
  try {
    sessionStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ timestamp: Date.now(), buildTag: buildTag || null, data }),
    );
  } catch {
    // Ignore storage quota or restricted context errors.
  }
}

/**
 * Provides build-time metrics immediately (SSR/SSG safe) and refreshes live
 * GitHub + npm data in the browser with short TTL caching.
 */
export function LiveMetricsProvider({ initialData, children }) {
  const [metrics, setMetrics] = useState(() => buildDefaultState(initialData));
  const inFlightRef = useRef(false);
  const buildTag = initialData?.latestRelease?.tag_name || null;

  const refresh = useCallback(async ({ force = false } = {}) => {
    if (inFlightRef.current) return;

    if (!force) {
      const cached = readCachedMetrics(buildTag);
      if (cached) {
        setMetrics((prev) => ({ ...prev, ...cached }));
        return;
      }
    }

    inFlightRef.current = true;
    try {
      const [repoResult, releaseResult, npmStatsResult, npmVersionResult] =
        await Promise.allSettled([
          fetchLiveRepoMetrics(),
          fetchLiveReleases(),
          fetchLiveNpmDownloadStats(),
          getNpmLatestVersion({ client: true }),
        ]);

      setMetrics((prev) => {
        const next = { ...prev };
        if (repoResult.status === 'fulfilled' && repoResult.value) {
          next.repoMetrics = repoResult.value;
        }
        if (releaseResult.status === 'fulfilled' && releaseResult.value) {
          next.latestRelease = releaseResult.value.latestRelease;
          next.version = releaseResult.value.version;
          next.releases = releaseResult.value.releases;
        }
        if (npmStatsResult.status === 'fulfilled' && npmStatsResult.value) {
          const mergedStats = { ...prev.npmDownloadStats };
          for (const period of ['weekly', 'monthly', 'lifetime']) {
            if (npmStatsResult.value[period]?.available) {
              mergedStats[period] = npmStatsResult.value[period];
            }
          }
          next.npmDownloadStats = mergedStats;
          next.npmDownloads = mergedStats.monthly;
        }
        if (npmVersionResult.status === 'fulfilled' && npmVersionResult.value) {
          next.npmVersion = npmVersionResult.value;
        } else if (releaseResult.status === 'fulfilled' && releaseResult.value?.version) {
          next.npmVersion = releaseResult.value.version;
        }

        writeCachedMetrics(next, buildTag);
        return next;
      });
    } finally {
      inFlightRef.current = false;
    }
  }, [buildTag]);

  useEffect(() => {
    refresh();
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') refresh();
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [refresh]);

  return (
    <LiveMetricsContext.Provider value={metrics}>
      {children}
    </LiveMetricsContext.Provider>
  );
}

/** Access live metrics; falls back cleanly in isolated component tests. */
export function useLiveMetrics(overrides) {
  const ctx = useContext(LiveMetricsContext);
  if (ctx) return ctx;
  return buildDefaultState(overrides);
}
