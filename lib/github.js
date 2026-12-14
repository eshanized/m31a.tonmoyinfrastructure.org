/**
 * GitHub API Client for M31A Repository
 *
 * Implements server-side fetching with build-time revalidation,
 * browser-safe live fetching, rate-limit protection, and fallbacks.
 */

const REPO_OWNER = 'eshanized';
const REPO_NAME = 'M31A';
const GITHUB_API_BASE = 'https://api.github.com';
const V024_BASE = `https://github.com/${REPO_OWNER}/${REPO_NAME}/releases/download/v0.2.4`;

// Authoritative static fallback data based on verified v0.2.4 release inspection
export const FALLBACK_RELEASE = {
  tag_name: 'v0.2.4',
  name: 'v0.2.4',
  published_at: '2026-12-07T07:46:56Z',
  html_url: `https://github.com/${REPO_OWNER}/${REPO_NAME}/releases/tag/v0.2.4`,
  body: `M31A v0.2.4 adds TokenRouter as a built-in provider, displays available thinking content by default, discovers host login PATH for external CLIs, allows reads outside the workspace, redesigns the usage heatmap around engineering activity, and ships 18 release assets including OS-native installers and SHA256SUMS.txt.

Install: npx m31a  (or download OS-native installers for macOS, Linux, and Windows below)`,
  assets: [
    { id: 844463212, name: 'm31a-v0.2.4-darwin-arm64.dmg', browser_download_url: `${V024_BASE}/m31a-v0.2.4-darwin-arm64.dmg`, size: 55068825, download_count: 0 },
    { id: 844463232, name: 'm31a-v0.2.4-darwin-arm64.pkg', browser_download_url: `${V024_BASE}/m31a-v0.2.4-darwin-arm64.pkg`, size: 54263630, download_count: 0 },
    { id: 844463392, name: 'm31a-v0.2.4-darwin-arm64.tar.gz', browser_download_url: `${V024_BASE}/m31a-v0.2.4-darwin-arm64.tar.gz`, size: 54247056, download_count: 0 },
    { id: 844463431, name: 'm31a-v0.2.4-darwin-x64.dmg', browser_download_url: `${V024_BASE}/m31a-v0.2.4-darwin-x64.dmg`, size: 57626895, download_count: 0 },
    { id: 844463439, name: 'm31a-v0.2.4-darwin-x64.pkg', browser_download_url: `${V024_BASE}/m31a-v0.2.4-darwin-x64.pkg`, size: 56905748, download_count: 0 },
    { id: 844463446, name: 'm31a-v0.2.4-darwin-x64.tar.gz', browser_download_url: `${V024_BASE}/m31a-v0.2.4-darwin-x64.tar.gz`, size: 56889408, download_count: 0 },
    { id: 844463769, name: 'm31a_0.2.4_amd64.deb', browser_download_url: `${V024_BASE}/m31a_0.2.4_amd64.deb`, size: 61846904, download_count: 0 },
    { id: 844463772, name: 'm31a_0.2.4_arm64.deb', browser_download_url: `${V024_BASE}/m31a_0.2.4_arm64.deb`, size: 61175830, download_count: 0 },
    { id: 844463146, name: 'm31a-0.2.4.x86_64.rpm', browser_download_url: `${V024_BASE}/m31a-0.2.4.x86_64.rpm`, size: 59805234, download_count: 0 },
    { id: 844463147, name: 'm31a-0.2.4.aarch64.rpm', browser_download_url: `${V024_BASE}/m31a-0.2.4.aarch64.rpm`, size: 59301011, download_count: 0 },
    { id: 844463153, name: 'm31a-0.2.4-x86_64.pkg.tar.zst', browser_download_url: `${V024_BASE}/m31a-0.2.4-x86_64.pkg.tar.zst`, size: 58596788, download_count: 0 },
    { id: 844463591, name: 'm31a-v0.2.4-linux-x64.tar.gz', browser_download_url: `${V024_BASE}/m31a-v0.2.4-linux-x64.tar.gz`, size: 60799458, download_count: 0 },
    { id: 844463454, name: 'm31a-v0.2.4-linux-arm64.tar.gz', browser_download_url: `${V024_BASE}/m31a-v0.2.4-linux-arm64.tar.gz`, size: 59927631, download_count: 0 },
    { id: 844463736, name: 'm31a-v0.2.4-win32-x64.exe', browser_download_url: `${V024_BASE}/m31a-v0.2.4-win32-x64.exe`, size: 156930560, download_count: 0 },
    { id: 844463768, name: 'm31a-v0.2.4-win32-x64.zip', browser_download_url: `${V024_BASE}/m31a-v0.2.4-win32-x64.zip`, size: 55637887, download_count: 0 },
    { id: 844463148, name: 'm31a-0.2.4.tgz', browser_download_url: `${V024_BASE}/m31a-0.2.4.tgz`, size: 9849888, download_count: 0 },
    { id: 844463196, name: 'm31a-v0.2.4-bundle.tar.gz', browser_download_url: `${V024_BASE}/m31a-v0.2.4-bundle.tar.gz`, size: 9940724, download_count: 0 },
    { id: 844463154, name: 'SHA256SUMS.txt', browser_download_url: `${V024_BASE}/SHA256SUMS.txt`, size: 1566, download_count: 0 },
  ],
};

export const FALLBACK_CHANGELOG = [
  {
    version: 'v0.2.4',
    tag_name: 'v0.2.4',
    name: 'v0.2.4',
    date: 'December 7, 2026',
    published_at: '2026-12-07T07:46:56Z',
    html_url: `https://github.com/${REPO_OWNER}/${REPO_NAME}/releases/tag/v0.2.4`,
    highlights: [
      'Add TokenRouter as a built-in inference provider.',
      'Show available thinking content by default in the terminal UI.',
      'Discover host login PATH for external CLIs and allow agent reads outside the workspace.',
      'Redesign usage heatmap around engineering activity and ship 18 OS-native binaries and installers.',
    ],
  },
  {
    version: 'v0.2.3',
    tag_name: 'v0.2.3',
    name: 'v0.2.3',
    date: 'December 4, 2026',
    published_at: '2026-12-04T23:28:09Z',
    html_url: `https://github.com/${REPO_OWNER}/${REPO_NAME}/releases/tag/v0.2.3`,
    highlights: [
      'Add execution-aware M31A Impact and agent behavior intelligence.',
      'Introduce branch-aware History V2 with edge-case fixes for rewind and resume.',
      'Group multiple skill activations cleanly in the terminal activity UI.',
      'Address audited terminal UX gaps and add missing feature guides.',
    ],
  },
  {
    version: 'v0.2.2',
    tag_name: 'v0.2.2',
    name: 'v0.2.2',
    date: 'December 3, 2026',
    published_at: '2026-12-03T02:23:50Z',
    html_url: `https://github.com/${REPO_OWNER}/${REPO_NAME}/releases/tag/v0.2.2`,
    highlights: [
      'Harden risk and incremental indexing correctness.',
      'Restore source-backed search (Exa) and direct page retrieval.',
      'Fix bounded nested delegation and durable agent team execution.',
    ],
  },
  {
    version: 'v0.2.1',
    tag_name: 'v0.2.1',
    name: 'v0.2.1',
    date: 'December 1, 2026',
    published_at: '2026-12-01T20:47:39Z',
    html_url: `https://github.com/${REPO_OWNER}/${REPO_NAME}/releases/tag/v0.2.1`,
    highlights: ['CI dependency and release automation updates.'],
  },
  {
    version: 'v0.2.0',
    tag_name: 'v0.2.0',
    name: 'v0.2.0',
    date: 'November 30, 2026',
    published_at: '2026-11-30T06:03:37Z',
    html_url: `https://github.com/${REPO_OWNER}/${REPO_NAME}/releases/tag/v0.2.0`,
    highlights: [
      'Published on npm as m31a@0.2.0 with OS-native installers and Node.js SEA binaries.',
      'Cross-platform packages for macOS, Linux (.deb, .rpm, Arch), and Windows (.exe).',
      'Sandbox container image published as ghcr.io/eshanized/m31a-sandbox:0.2.0.',
      'Documentation site migrated to VitePress with expanded CLI, architecture, and security reference.',
    ],
  },
  {
    version: 'v0.1.15',
    tag_name: 'v0.1.15',
    name: 'v0.1.15',
    date: 'November 14, 2026',
    published_at: '2026-11-14T19:06:30Z',
    html_url: `https://github.com/${REPO_OWNER}/${REPO_NAME}/releases/tag/v0.1.15`,
    highlights: ['Demand-driven coordination and worktree-first execution for concurrent coding tasks.'],
  },
];

export const FALLBACK_REPO_DATA = {
  stargazers_count: 21,
  forks_count: 3,
  open_issues_count: 2,
  default_branch: 'master',
  description: 'M31A — open-source agentic coding terminal powered by NVIDIA NIM',
  html_url: `https://github.com/${REPO_OWNER}/${REPO_NAME}`,
};

function getServerHeaders(withAuth = true) {
  const headers = {
    Accept: 'application/vnd.github.v3+json',
    'User-Agent': 'm31a-website-fetcher',
  };
  if (withAuth && typeof process !== 'undefined' && process.env?.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

/**
 * Perform a GitHub API request safely on both server and browser.
 * On the server, retries once without Authorization if a scoped GITHUB_TOKEN is rejected.
 */
async function githubFetchJson(endpoint, { revalidate = 3600, client = false } = {}) {
  const url = `${GITHUB_API_BASE}${endpoint}`;

  if (client) {
    const res = await fetch(url, {
      headers: { Accept: 'application/vnd.github.v3+json' },
      cache: 'no-store',
    });
    if (!res.ok) return null;
    return res.json();
  }

  const hasToken = typeof process !== 'undefined' && Boolean(process.env?.GITHUB_TOKEN);
  const res = await fetch(url, {
    headers: getServerHeaders(true),
    next: { revalidate },
  });

  if (!res.ok && hasToken && (res.status === 401 || res.status === 403 || res.status === 404)) {
    const retryRes = await fetch(url, {
      headers: getServerHeaders(false),
      next: { revalidate },
    });
    if (!retryRes.ok) return null;
    return retryRes.json();
  }

  if (!res.ok) return null;
  return res.json();
}

export function extractHighlightsFromBody(body) {
  if (!body) return [];
  const lines = body.split('\n');
  const bulletLines = lines
    .map((l) => l.trim())
    .filter((l) => l.startsWith('- ') || l.startsWith('* '))
    .map((l) => l.replace(/^[-*]\s+/, '').trim())
    .filter((l) => l.length > 0);

  if (bulletLines.length > 0) {
    return bulletLines.slice(0, 8);
  }

  return body
    .split('\n\n')
    .map((p) => p.trim())
    .filter((p) => p.length > 0 && !p.startsWith('#'))
    .slice(0, 5);
}

export function normalizeRelease(data) {
  if (!data || typeof data !== 'object' || !data.tag_name) {
    return FALLBACK_RELEASE;
  }
  return {
    tag_name: data.tag_name || FALLBACK_RELEASE.tag_name,
    name: data.name || data.tag_name || FALLBACK_RELEASE.name,
    published_at: data.published_at || FALLBACK_RELEASE.published_at,
    html_url: data.html_url || FALLBACK_RELEASE.html_url,
    body: data.body || FALLBACK_RELEASE.body,
    assets: Array.isArray(data.assets) && data.assets.length > 0 ? data.assets : FALLBACK_RELEASE.assets,
  };
}

export function normalizeChangelog(list) {
  if (!Array.isArray(list) || list.length === 0) {
    return FALLBACK_CHANGELOG;
  }
  return list.map((rel) => {
    const rawBody = rel.body || '';
    const highlights = extractHighlightsFromBody(rawBody);

    return {
      version: rel.tag_name || FALLBACK_RELEASE.tag_name,
      tag_name: rel.tag_name || FALLBACK_RELEASE.tag_name,
      name: rel.name || rel.tag_name || 'Release',
      date: rel.published_at
        ? new Date(rel.published_at).toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric',
          })
        : 'Recent',
      published_at: rel.published_at,
      html_url: rel.html_url || `https://github.com/${REPO_OWNER}/${REPO_NAME}/releases`,
      body: rawBody,
      highlights: highlights.length > 0 ? highlights : ['Release maintenance and stability improvements.'],
      author: rel.author
        ? {
            login: rel.author.login,
            avatar_url: rel.author.avatar_url,
            html_url: rel.author.html_url,
          }
        : null,
      assets: Array.isArray(rel.assets) ? rel.assets : [],
      prerelease: Boolean(rel.prerelease),
    };
  });
}

export function normalizeRepoMetrics(data) {
  if (!data || typeof data !== 'object') {
    return FALLBACK_REPO_DATA;
  }
  return {
    stargazers_count: typeof data.stargazers_count === 'number' ? data.stargazers_count : FALLBACK_REPO_DATA.stargazers_count,
    forks_count: typeof data.forks_count === 'number' ? data.forks_count : FALLBACK_REPO_DATA.forks_count,
    open_issues_count: typeof data.open_issues_count === 'number' ? data.open_issues_count : FALLBACK_REPO_DATA.open_issues_count,
    default_branch: data.default_branch || FALLBACK_REPO_DATA.default_branch,
    description: data.description || FALLBACK_REPO_DATA.description,
    html_url: data.html_url || FALLBACK_REPO_DATA.html_url,
  };
}

export async function getLatestRelease() {
  try {
    const data = await githubFetchJson(`/repos/${REPO_OWNER}/${REPO_NAME}/releases/latest`, {
      revalidate: 3600,
    });
    return data ? normalizeRelease(data) : FALLBACK_RELEASE;
  } catch {
    return FALLBACK_RELEASE;
  }
}

export async function getLatestVersion() {
  try {
    const release = await getLatestRelease();
    if (release && release.tag_name) {
      return release.tag_name.replace(/^v/, '');
    }
    return FALLBACK_RELEASE.tag_name.replace(/^v/, '');
  } catch {
    return FALLBACK_RELEASE.tag_name.replace(/^v/, '');
  }
}

export async function getChangelog() {
  try {
    const list = await githubFetchJson(`/repos/${REPO_OWNER}/${REPO_NAME}/releases?per_page=15`, {
      revalidate: 3600,
    });
    return Array.isArray(list) && list.length > 0 ? normalizeChangelog(list) : FALLBACK_CHANGELOG;
  } catch {
    return FALLBACK_CHANGELOG;
  }
}

export async function getRepoMetrics() {
  try {
    const data = await githubFetchJson(`/repos/${REPO_OWNER}/${REPO_NAME}`, {
      revalidate: 1800,
    });
    return data ? normalizeRepoMetrics(data) : FALLBACK_REPO_DATA;
  } catch {
    return FALLBACK_REPO_DATA;
  }
}

export async function getRecentReleases(limit = 5) {
  try {
    const list = await githubFetchJson(`/repos/${REPO_OWNER}/${REPO_NAME}/releases?per_page=${limit}`, {
      revalidate: 3600,
    });
    if (Array.isArray(list) && list.length > 0) {
      return list;
    }
    return [FALLBACK_RELEASE];
  } catch {
    return [FALLBACK_RELEASE];
  }
}

export async function fetchLiveRepoMetrics() {
  try {
    const data = await githubFetchJson(`/repos/${REPO_OWNER}/${REPO_NAME}`, { client: true });
    if (!data || typeof data.stargazers_count !== 'number') return null;
    return normalizeRepoMetrics(data);
  } catch {
    return null;
  }
}

export async function fetchLiveReleases(limit = 15) {
  try {
    const list = await githubFetchJson(`/repos/${REPO_OWNER}/${REPO_NAME}/releases?per_page=${limit}`, {
      client: true,
    });
    if (!Array.isArray(list) || list.length === 0) return null;
    const stable = list.find((r) => !r.draft && !r.prerelease) || list[0];
    const latestRelease = normalizeRelease(stable);
    const releases = normalizeChangelog(list);
    return {
      latestRelease,
      version: latestRelease.tag_name.replace(/^v/, ''),
      releases,
    };
  } catch {
    return null;
  }
}


// -----------------------------------------------------------------------------
// Community contributors
// -----------------------------------------------------------------------------

const CONTRIBUTOR_CACHE_KEY = 'm31a:github:contributors:v1';
const CONTRIBUTOR_CACHE_TTL = 6 * 60 * 60 * 1000;
const MAX_PROFILE_LOOKUPS = 24;
const PROFILE_LOOKUP_CONCURRENCY = 4;

/**
 * Normalize GitHub's repository contributors response and enrich it with public
 * profile fields. Only named human accounts are eligible for the Hall of Fame.
 */
export function normalizeContributors(contributors, profiles = {}) {
  if (!Array.isArray(contributors)) return [];

  return contributors
    .filter((contributor) => {
      const login = typeof contributor?.login === 'string' ? contributor.login.trim() : '';
      const profile = login ? profiles[login] : null;
      const contributorType = String(contributor?.type || '').toLowerCase();
      const profileType = String(profile?.type || '').toLowerCase();

      return (
        login.length > 0 &&
        contributorType !== 'bot' &&
        profileType !== 'bot' &&
        !/\[bot\]$/i.test(login)
      );
    })
    .map((contributor) => {
      const login = contributor.login.trim();
      const profile = profiles[login] || {};
      const name = typeof profile.name === 'string' && profile.name.trim()
        ? profile.name.trim()
        : login;
      const bio = typeof profile.bio === 'string' ? profile.bio.trim() : '';

      return {
        login,
        name,
        bio,
        avatar_url: profile.avatar_url || contributor.avatar_url || null,
        profile_url: `https://github.com/${encodeURIComponent(login)}`,
        contributions: Number.isFinite(Number(contributor.contributions))
          ? Number(contributor.contributions)
          : 0,
      };
    })
    .sort((a, b) => b.contributions - a.contributions);
}

function readContributorCache() {
  if (typeof window === 'undefined') return null;

  try {
    const raw = window.localStorage.getItem(CONTRIBUTOR_CACHE_KEY);
    if (!raw) return null;

    const cached = JSON.parse(raw);
    if (!Array.isArray(cached?.contributors) || !Number.isFinite(cached?.fetchedAt)) {
      return null;
    }

    return {
      contributors: cached.contributors,
      fresh: Date.now() - cached.fetchedAt < CONTRIBUTOR_CACHE_TTL,
    };
  } catch {
    return null;
  }
}

function writeContributorCache(contributors) {
  if (typeof window === 'undefined') return;

  try {
    window.localStorage.setItem(
      CONTRIBUTOR_CACHE_KEY,
      JSON.stringify({ fetchedAt: Date.now(), contributors }),
    );
  } catch {
    // Storage can be disabled or full; the live result remains usable.
  }
}

async function mapWithConcurrency(items, concurrency, mapper) {
  const results = new Array(items.length);
  let nextIndex = 0;

  await Promise.all(
    Array.from({ length: Math.min(concurrency, items.length) }, async () => {
      while (nextIndex < items.length) {
        const index = nextIndex++;
        results[index] = await mapper(items[index]);
      }
    }),
  );

  return results;
}

/**
 * Fetch the M31A contributor list in the browser so the static GitHub Pages
 * export stays current without requiring a server runtime. GitHub's public
 * unauthenticated API has a low hourly limit, so profile enrichment is capped
 * and the combined result is cached locally for six hours. Every contributor
 * returned by the repository endpoint is still shown, even without enrichment.
 */
export async function fetchLiveContributors() {
  const cached = readContributorCache();
  if (cached?.fresh) return cached.contributors;

  try {
    const list = await githubFetchJson(
      `/repos/${REPO_OWNER}/${REPO_NAME}/contributors?per_page=100`,
      { client: true },
    );

    if (!Array.isArray(list)) {
      return cached?.contributors || null;
    }

    const eligible = list.filter((contributor) => {
      const login = typeof contributor?.login === 'string' ? contributor.login.trim() : '';
      return (
        login.length > 0 &&
        String(contributor?.type || '').toLowerCase() !== 'bot' &&
        !/\[bot\]$/i.test(login)
      );
    });

    const profileTargets = eligible.slice(0, MAX_PROFILE_LOOKUPS);
    const profilePairs = await mapWithConcurrency(
      profileTargets,
      PROFILE_LOOKUP_CONCURRENCY,
      async (contributor) => {
        try {
          const profile = await githubFetchJson(
            `/users/${encodeURIComponent(contributor.login)}`,
            { client: true },
          );
          return [contributor.login, profile];
        } catch {
          return [contributor.login, null];
        }
      },
    );

    const profiles = Object.fromEntries(profilePairs);
    const normalized = normalizeContributors(eligible, profiles);
    writeContributorCache(normalized);
    return normalized;
  } catch {
    return cached?.contributors || null;
  }
}
