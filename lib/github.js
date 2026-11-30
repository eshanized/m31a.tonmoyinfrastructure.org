/**
 * GitHub API Client for M31A Repository
 *
 * Implements server-side fetching with sensible cache revalidation,
 * strict rate-limit protection, and robust fallbacks based on real repository metadata.
 */

const REPO_OWNER = 'eshanized';
const REPO_NAME = 'M31A';
const GITHUB_API_BASE = 'https://api.github.com';

// Authoritative static fallback data based on verified repo inspection
export const FALLBACK_RELEASE = {
  tag_name: 'v0.2.0',
  name: 'v0.2.0',
  published_at: '2026-11-30T06:03:37Z',
  html_url: `https://github.com/${REPO_OWNER}/${REPO_NAME}/releases/tag/v0.2.0`,
  body: `M31A v0.2.0 is published on npm as m31a@0.2.0 and on GitHub Releases with source and bundle tarballs, cross-platform standalone binaries, and SHA256SUMS. The sandbox container image is ghcr.io/eshanized/m31a-sandbox:0.2.0.

Install: npm install -g m31a  (or run with npx m31a)

See the official release notes for the complete change list.`,
  assets: [
    {
      id: 1,
      name: 'm31a-0.2.0.tgz',
      browser_download_url: `https://github.com/${REPO_OWNER}/${REPO_NAME}/releases/download/v0.2.0/m31a-0.2.0.tgz`,
      size: 8092184,
      download_count: 0,
    },
    {
      id: 2,
      name: 'm31a-v0.2.0-bundle.tar.gz',
      browser_download_url: `https://github.com/${REPO_OWNER}/${REPO_NAME}/releases/download/v0.2.0/m31a-v0.2.0-bundle.tar.gz`,
      size: 8172939,
      download_count: 0,
    },
    {
      id: 3,
      name: 'm31a-v0.2.0-linux-x64.tar.gz',
      browser_download_url: `https://github.com/${REPO_OWNER}/${REPO_NAME}/releases/download/v0.2.0/m31a-v0.2.0-linux-x64.tar.gz`,
      size: 54782979,
      download_count: 0,
    },
    {
      id: 4,
      name: 'm31a-v0.2.0-darwin-arm64.tar.gz',
      browser_download_url: `https://github.com/${REPO_OWNER}/${REPO_NAME}/releases/download/v0.2.0/m31a-v0.2.0-darwin-arm64.tar.gz`,
      size: 48192522,
      download_count: 0,
    },
  ],
};

export const FALLBACK_CHANGELOG = [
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
    published_at: '2026-11-14T00:00:00Z',
    html_url: `https://github.com/${REPO_OWNER}/${REPO_NAME}/releases/tag/v0.1.15`,
    highlights: ['See the official v0.1.15 release notes for the full change list.'],
  },
  {
    version: 'v0.1.14',
    tag_name: 'v0.1.14',
    name: 'v0.1.14',
    date: 'November 7, 2026',
    published_at: '2026-11-07T00:00:00Z',
    html_url: `https://github.com/${REPO_OWNER}/${REPO_NAME}/releases/tag/v0.1.14`,
    highlights: ['See the official v0.1.14 release notes for the full change list.'],
  },
  {
    version: 'v0.1.13',
    tag_name: 'v0.1.13',
    name: 'v0.1.13',
    date: 'November 1, 2026',
    published_at: '2026-11-01T00:00:00Z',
    html_url: `https://github.com/${REPO_OWNER}/${REPO_NAME}/releases/tag/v0.1.13`,
    highlights: ['See the official v0.1.13 release notes for the full change list.'],
  },
];

export const FALLBACK_REPO_DATA = {
  stargazers_count: 12,
  forks_count: 2,
  open_issues_count: 10,
  default_branch: 'master',
  description: 'M31A — open-source agentic coding terminal powered by NVIDIA NIM',
  html_url: `https://github.com/${REPO_OWNER}/${REPO_NAME}`,
};

const getHeaders = () => {
  const headers = {
    Accept: 'application/vnd.github.v3+json',
    'User-Agent': 'm31a-website-fetcher',
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
};

function extractHighlightsFromBody(body) {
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

/**
 * Fetch latest release from GitHub with fallback and revalidation.
 */
export async function getLatestRelease() {
  try {
    const res = await fetch(`${GITHUB_API_BASE}/repos/${REPO_OWNER}/${REPO_NAME}/releases/latest`, {
      headers: getHeaders(),
      next: { revalidate: 3600 }, // Cache for 1 hour
    });

    if (!res.ok) {
      return FALLBACK_RELEASE;
    }

    const data = await res.json();
    return {
      tag_name: data.tag_name || FALLBACK_RELEASE.tag_name,
      name: data.name || data.tag_name || FALLBACK_RELEASE.name,
      published_at: data.published_at || FALLBACK_RELEASE.published_at,
      html_url: data.html_url || FALLBACK_RELEASE.html_url,
      body: data.body || FALLBACK_RELEASE.body,
      assets: Array.isArray(data.assets) && data.assets.length > 0 ? data.assets : FALLBACK_RELEASE.assets,
    };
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
    return '0.2.0';
  }
}

/**
 * Fetch changelog dynamically from GitHub Releases.
 */
export async function getChangelog() {
  try {
    const res = await fetch(`${GITHUB_API_BASE}/repos/${REPO_OWNER}/${REPO_NAME}/releases?per_page=15`, {
      headers: getHeaders(),
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      return FALLBACK_CHANGELOG;
    }

    const list = await res.json();
    if (Array.isArray(list) && list.length > 0) {
      return list.map((rel) => {
        const rawBody = rel.body || '';
        const highlights = extractHighlightsFromBody(rawBody);

        return {
          version: rel.tag_name || 'v0.2.0',
          tag_name: rel.tag_name || 'v0.2.0',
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

    return FALLBACK_CHANGELOG;
  } catch {
    return FALLBACK_CHANGELOG;
  }
}

/**
 * Fetch repository metrics (stars, forks, open issues).
 */
export async function getRepoMetrics() {
  try {
    const res = await fetch(`${GITHUB_API_BASE}/repos/${REPO_OWNER}/${REPO_NAME}`, {
      headers: getHeaders(),
      next: { revalidate: 1800 }, // Cache for 30 minutes
    });

    if (!res.ok) {
      return FALLBACK_REPO_DATA;
    }

    const data = await res.json();
    return {
      stargazers_count: typeof data.stargazers_count === 'number' ? data.stargazers_count : FALLBACK_REPO_DATA.stargazers_count,
      forks_count: typeof data.forks_count === 'number' ? data.forks_count : FALLBACK_REPO_DATA.forks_count,
      open_issues_count: typeof data.open_issues_count === 'number' ? data.open_issues_count : FALLBACK_REPO_DATA.open_issues_count,
      default_branch: data.default_branch || FALLBACK_REPO_DATA.default_branch,
      description: data.description || FALLBACK_REPO_DATA.description,
      html_url: data.html_url || FALLBACK_REPO_DATA.html_url,
    };
  } catch {
    return FALLBACK_REPO_DATA;
  }
}

/**
 * Fetch recent releases list.
 */
export async function getRecentReleases(limit = 5) {
  try {
    const res = await fetch(`${GITHUB_API_BASE}/repos/${REPO_OWNER}/${REPO_NAME}/releases?per_page=${limit}`, {
      headers: getHeaders(),
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      return [FALLBACK_RELEASE];
    }

    const list = await res.json();
    if (Array.isArray(list) && list.length > 0) {
      return list;
    }
    return [FALLBACK_RELEASE];
  } catch {
    return [FALLBACK_RELEASE];
  }
}
