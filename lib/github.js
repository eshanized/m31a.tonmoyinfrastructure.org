/**
 * GitHub API Client for M31A Repository
 *
 * Implements server-side fetching with build-time revalidation,
 * browser-safe live fetching, rate-limit protection, and fallbacks.
 */

const REPO_OWNER = 'eshanized';
const REPO_NAME = 'M31A';
const GITHUB_API_BASE = 'https://api.github.com';

// Authoritative static fallback data based on verified repo inspection
export const FALLBACK_RELEASE = {
  tag_name: 'v0.2.3',
  name: 'v0.2.3',
  published_at: '2026-12-04T23:28:09Z',
  html_url: 'https://github.com/eshanized/M31A/releases/tag/v0.2.3',
  body: `M31A v0.2.3 is published on npm as m31a@0.2.3 and on GitHub Releases.

Highlights:
- Branch-aware History V2 with non-destructive conversation branching and legacy session compatibility.
- Execution-aware M31A Impact with LCOV mapping and explicit unavailable-coverage states.
- Dependency-informed agent-team task ownership and deterministic behavior-graph primitives.
- Improved API-key masking, session browser recovery, grouped skill activity, and rate-limit-aware retries.
- A2A OpenID Connect / PKCE authentication and configurable API-key placement.

The release also removes the retired VS Code IDE companion. ACP remains available for compatible clients.

See the official release notes for the complete change list.`,
  assets: [
    { id: 834418990, name: 'm31a-0.2.3.tgz', browser_download_url: 'https://github.com/eshanized/M31A/releases/download/v0.2.3/m31a-0.2.3.tgz', size: 9679011, download_count: 1 },
    { id: 834418986, name: 'm31a-v0.2.3-bundle.tar.gz', browser_download_url: 'https://github.com/eshanized/M31A/releases/download/v0.2.3/m31a-v0.2.3-bundle.tar.gz', size: 9769484, download_count: 1 },
    { id: 834418993, name: 'm31a-v0.2.3-darwin-arm64.tar.gz', browser_download_url: 'https://github.com/eshanized/M31A/releases/download/v0.2.3/m31a-v0.2.3-darwin-arm64.tar.gz', size: 53961953, download_count: 1 },
    { id: 834418992, name: 'm31a-v0.2.3-darwin-x64.tar.gz', browser_download_url: 'https://github.com/eshanized/M31A/releases/download/v0.2.3/m31a-v0.2.3-darwin-x64.tar.gz', size: 56592122, download_count: 1 },
    { id: 834419005, name: 'm31a-v0.2.3-linux-arm64.tar.gz', browser_download_url: 'https://github.com/eshanized/M31A/releases/download/v0.2.3/m31a-v0.2.3-linux-arm64.tar.gz', size: 59641639, download_count: 1 },
    { id: 834419030, name: 'm31a-v0.2.3-linux-x64.tar.gz', browser_download_url: 'https://github.com/eshanized/M31A/releases/download/v0.2.3/m31a-v0.2.3-linux-x64.tar.gz', size: 60508980, download_count: 1 },
    { id: 834419029, name: 'm31a-v0.2.3-win32-x64.zip', browser_download_url: 'https://github.com/eshanized/M31A/releases/download/v0.2.3/m31a-v0.2.3-win32-x64.zip', size: 55343113, download_count: 1 },
    { id: 834418991, name: 'SHA256SUMS.txt', browser_download_url: 'https://github.com/eshanized/M31A/releases/download/v0.2.3/SHA256SUMS.txt', size: 651, download_count: 1 },
  ],
};

export const FALLBACK_CHANGELOG = [
  {
    version: 'v0.2.3',
    tag_name: 'v0.2.3',
    name: 'v0.2.3',
    date: 'December 5, 2026',
    published_at: '2026-12-04T23:28:09Z',
    html_url: 'https://github.com/eshanized/M31A/releases/tag/v0.2.3',
    highlights: [
      'Branch-aware History V2 creates non-destructive conversation branches and preserves compatibility with existing JSON and JSONL history.',
      'Execution-aware M31A Impact maps LCOV evidence to indexed files and symbols; missing measurements remain unavailable rather than being shown as zero.',
      'Agent-team coordination checks declared source ownership against static dependencies before accepting parallel work.',
      'Improved terminal credential masking, session recovery, skill activity grouping, rate-limit-aware retries, and A2A OpenID Connect authentication.',
      'Removed the retired VS Code companion and related IDE bridge while retaining ACP for compatible clients.',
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
      'Fix bounded nested delegation and durable agent team execution.',
      'Secure team state and cancellation lifecycles.',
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
      'Published on npm as m31a@0.2.0 with Node.js 20+ support.',
      'Cross-platform standalone binaries, source and bundle tarballs, and SHA256SUMS on GitHub Releases.',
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
    highlights: ['See the official v0.1.15 release notes for the full change list.'],
  },
];

export const FALLBACK_REPO_DATA = {
  stargazers_count: 20,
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

/**
 * Fetch latest release from GitHub with fallback and revalidation.
 */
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

/**
 * Fetch latest version string dynamically from GitHub.
 */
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

/**
 * Fetch changelog dynamically from GitHub Releases.
 */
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

/**
 * Fetch repository metrics (stars, forks, open issues).
 */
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

/**
 * Fetch recent releases list.
 */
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

/**
 * Browser-safe live fetchers that return null on error/rate-limit
 * so fresher build-time data is never overwritten by stale fallbacks.
 */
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
