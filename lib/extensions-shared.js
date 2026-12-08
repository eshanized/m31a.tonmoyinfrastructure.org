export const REGISTRY_PUBLIC_URL =
  'https://m31a.tonmoyinfrastructure.org/extensions/registry.json';

/**
 * Extension capabilities verified against M31A's extension manifest & loader
 * (`packages/cli/src/config/extension.ts`, `extensionContentSummary.ts`).
 */
export const CAPABILITY_DEFINITIONS = [
  { key: 'hasMCP', id: 'mcp', label: 'MCP', description: 'Model Context Protocol servers' },
  { key: 'hasSkills', id: 'skills', label: 'Agent Skills', description: 'Reusable SKILL.md workflows' },
  { key: 'hasAgents', id: 'agents', label: 'Agents', description: 'Subagent definitions' },
  { key: 'hasHooks', id: 'hooks', label: 'Hooks', description: 'Lifecycle event hooks' },
  { key: 'hasCustomCommands', id: 'commands', label: 'Custom Commands', description: 'TOML slash commands' },
  { key: 'hasContext', id: 'context', label: 'Context', description: 'M31A.md context instructions' },
  { key: 'hasPolicies', id: 'policies', label: 'Policies', description: 'Extension policy rules' },
  { key: 'hasThemes', id: 'themes', label: 'Themes', description: 'Custom terminal themes' },
];

const REQUIRED_STRING_FIELDS = [
  'id',
  'url',
  'fullName',
  'extensionName',
  'extensionVersion',
  'extensionDescription',
];

const REQUIRED_BOOLEAN_FIELDS = [
  'hasMCP',
  'hasContext',
  'hasHooks',
  'hasSkills',
  'hasCustomCommands',
];

const OPTIONAL_BOOLEAN_FIELDS = [
  'hasAgents',
  'hasPolicies',
  'hasThemes',
  'featured',
];

export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const SEMVER_PATTERN = /^v?\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/;
const MAINTENANCE_TIERS = new Set(['official', 'community']);

export function slugifyExtensionName(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function isValidHttpUrl(value) {
  if (typeof value !== 'string' || !value.trim()) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function isValidAvatarOrImageUrl(value) {
  if (typeof value !== 'string') return false;
  if (value === '') return true;
  if (value.startsWith('/') && !value.startsWith('//')) return true;
  return isValidHttpUrl(value);
}

function isValidDateString(value) {
  if (typeof value !== 'string' || !value.trim()) return false;
  const time = Date.parse(value);
  return Number.isFinite(time);
}

function normalizeOptionalString(value, fieldName, label) {
  if (value === undefined) return undefined;
  if (typeof value !== 'string' || !value.trim()) {
    throw new Error(`${label} has invalid "${fieldName}"; expected a non-empty string`);
  }
  return value.trim();
}

function normalizeOptionalUrl(value, fieldName, label) {
  if (value === undefined) return undefined;
  if (!isValidHttpUrl(value)) {
    throw new Error(`${label} has invalid "${fieldName}" URL: "${value}"`);
  }
  return value.trim();
}

function normalizeStringArray(value, fieldName, label) {
  if (value === undefined) return [];
  if (!Array.isArray(value) || value.some((item) => typeof item !== 'string' || !item.trim())) {
    throw new Error(`${label} has invalid "${fieldName}"; expected an array of non-empty strings`);
  }
  return value.map((item) => item.trim());
}

/**
 * Validates and normalizes a single registry entry while preserving all
 * required `RegistryExtension` fields for M31A CLI compatibility.
 */
export function validateExtensionEntry(entry, index, seenIds, seenSlugs) {
  const label = `Registry entry[${index}]`;
  if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
    throw new Error(`${label} must be a JSON object`);
  }

  for (const field of REQUIRED_STRING_FIELDS) {
    if (typeof entry[field] !== 'string' || !entry[field].trim()) {
      throw new Error(`${label} is missing required non-empty string "${field}"`);
    }
  }

  if (typeof entry.repoDescription !== 'string') {
    throw new Error(`${label} must define "repoDescription" as a string`);
  }
  if (typeof entry.avatarUrl !== 'string' || !isValidAvatarOrImageUrl(entry.avatarUrl)) {
    throw new Error(`${label} has invalid "avatarUrl"`);
  }
  if (typeof entry.licenseKey !== 'string') {
    throw new Error(`${label} must define "licenseKey" as a string`);
  }
  if (typeof entry.lastUpdated !== 'string') {
    throw new Error(`${label} must define "lastUpdated" as a string`);
  }
  if (entry.lastUpdated !== '' && !isValidDateString(entry.lastUpdated)) {
    throw new Error(`${label} has invalid "lastUpdated" date: "${entry.lastUpdated}"`);
  }

  if (typeof entry.rank !== 'number' || !Number.isFinite(entry.rank) || entry.rank < 0) {
    throw new Error(`${label} must define "rank" as a non-negative finite number`);
  }
  if (typeof entry.stars !== 'number' || !Number.isFinite(entry.stars) || entry.stars < 0) {
    throw new Error(`${label} must define "stars" as a non-negative finite number`);
  }

  if (!isValidHttpUrl(entry.url)) {
    throw new Error(`${label} has invalid repository/source "url": "${entry.url}"`);
  }

  if (!SEMVER_PATTERN.test(entry.extensionVersion.trim())) {
    throw new Error(
      `${label} has invalid "extensionVersion": "${entry.extensionVersion}" (expected semver like 1.0.0)`,
    );
  }

  for (const field of REQUIRED_BOOLEAN_FIELDS) {
    if (typeof entry[field] !== 'boolean') {
      throw new Error(`${label} must define boolean "${field}"`);
    }
  }

  for (const field of OPTIONAL_BOOLEAN_FIELDS) {
    if (entry[field] !== undefined && typeof entry[field] !== 'boolean') {
      throw new Error(`${label} must define "${field}" as a boolean when provided`);
    }
  }

  const id = entry.id.trim();
  if (seenIds.has(id)) {
    throw new Error(`${label} has duplicate "id": "${id}"`);
  }
  seenIds.add(id);

  const rawSlug =
    entry.slug !== undefined ? entry.slug : slugifyExtensionName(entry.extensionName);
  if (typeof rawSlug !== 'string' || !SLUG_PATTERN.test(rawSlug)) {
    throw new Error(
      `${label} has invalid "slug": "${rawSlug}" (expected lowercase alphanumeric words separated by hyphens)`,
    );
  }
  if (seenSlugs.has(rawSlug)) {
    throw new Error(`${label} has duplicate "slug": "${rawSlug}"`);
  }
  seenSlugs.add(rawSlug);

  const repository = normalizeOptionalUrl(entry.repository, 'repository', label) || entry.url.trim();
  const author = normalizeOptionalString(entry.author, 'author', label);
  const authorUrl = normalizeOptionalUrl(entry.authorUrl, 'authorUrl', label);
  const homepage = normalizeOptionalUrl(entry.homepage, 'homepage', label);
  const documentation = normalizeOptionalUrl(entry.documentation, 'documentation', label);
  const license = normalizeOptionalString(entry.license, 'license', label);
  const tags = normalizeStringArray(entry.tags, 'tags', label);
  const categories = normalizeStringArray(entry.categories, 'categories', label);

  let maintenance = 'community';
  if (entry.maintenance !== undefined) {
    if (typeof entry.maintenance !== 'string' || !MAINTENANCE_TIERS.has(entry.maintenance)) {
      throw new Error(`${label} has invalid "maintenance" tier; expected "official" or "community"`);
    }
    maintenance = entry.maintenance;
  }

  let compatibility;
  if (entry.compatibility !== undefined) {
    if (typeof entry.compatibility === 'string' && entry.compatibility.trim()) {
      compatibility = entry.compatibility.trim();
    } else if (
      entry.compatibility &&
      typeof entry.compatibility === 'object' &&
      !Array.isArray(entry.compatibility) &&
      typeof entry.compatibility.m31a === 'string' &&
      entry.compatibility.m31a.trim()
    ) {
      compatibility = entry.compatibility.m31a.trim();
    } else {
      throw new Error(`${label} has invalid "compatibility" specification`);
    }
  }

  let configuration;
  if (entry.configuration !== undefined) {
    if (typeof entry.configuration === 'string' && entry.configuration.trim()) {
      configuration = [entry.configuration.trim()];
    } else if (
      Array.isArray(entry.configuration) &&
      entry.configuration.every((item) => typeof item === 'string' && item.trim())
    ) {
      configuration = entry.configuration.map((item) => item.trim());
    } else {
      throw new Error(`${label} has invalid "configuration"; expected string or string[]`);
    }
  }

  let envVars;
  if (entry.envVars !== undefined) {
    if (!Array.isArray(entry.envVars)) {
      throw new Error(`${label} has invalid "envVars"; expected an array`);
    }
    envVars = entry.envVars.map((envItem, envIdx) => {
      if (!envItem || typeof envItem !== 'object' || Array.isArray(envItem)) {
        throw new Error(`${label} envVars[${envIdx}] must be an object`);
      }
      if (typeof envItem.name !== 'string' || !envItem.name.trim()) {
        throw new Error(`${label} envVars[${envIdx}] requires a non-empty "name"`);
      }
      if (envItem.description !== undefined && typeof envItem.description !== 'string') {
        throw new Error(`${label} envVars[${envIdx}] "description" must be a string`);
      }
      if (envItem.required !== undefined && typeof envItem.required !== 'boolean') {
        throw new Error(`${label} envVars[${envIdx}] "required" must be a boolean`);
      }
      if (envItem.sensitive !== undefined && typeof envItem.sensitive !== 'boolean') {
        throw new Error(`${label} envVars[${envIdx}] "sensitive" must be a boolean`);
      }
      return {
        name: envItem.name.trim(),
        description: envItem.description?.trim() || '',
        required: Boolean(envItem.required),
        sensitive: Boolean(envItem.sensitive),
      };
    });
  }

  return {
    id,
    slug: rawSlug,
    rank: entry.rank,
    url: entry.url.trim(),
    repository,
    fullName: entry.fullName.trim(),
    repoDescription: entry.repoDescription.trim(),
    stars: entry.stars,
    lastUpdated: entry.lastUpdated.trim(),
    extensionName: entry.extensionName.trim(),
    extensionVersion: entry.extensionVersion.trim(),
    extensionDescription: entry.extensionDescription.trim(),
    avatarUrl: entry.avatarUrl.trim(),
    hasMCP: entry.hasMCP,
    hasContext: entry.hasContext,
    hasHooks: entry.hasHooks,
    hasSkills: entry.hasSkills,
    hasCustomCommands: entry.hasCustomCommands,
    hasAgents: Boolean(entry.hasAgents),
    hasPolicies: Boolean(entry.hasPolicies),
    hasThemes: Boolean(entry.hasThemes),
    licenseKey: entry.licenseKey.trim(),
    license: license || (entry.licenseKey.trim() || undefined),
    author: author || entry.fullName.split('/')[0]?.trim() || undefined,
    authorUrl,
    homepage,
    documentation,
    tags,
    categories,
    featured: Boolean(entry.featured),
    maintenance,
    compatibility,
    configuration,
    envVars,
  };
}

/**
 * Validates a parsed registry JSON value (must be an array of valid extensions).
 */
export function validateRegistry(data) {
  if (!Array.isArray(data)) {
    throw new Error('Extension registry JSON must be a top-level array');
  }
  const seenIds = new Set();
  const seenSlugs = new Set();
  return data.map((entry, index) =>
    validateExtensionEntry(entry, index, seenIds, seenSlugs),
  );
}

/**
 * Parses and validates a raw JSON string representing the extension registry.
 */
export function parseAndValidateRegistry(rawJson) {
  let parsed;
  try {
    parsed = JSON.parse(rawJson);
  } catch (error) {
    throw new Error(`Invalid extension registry JSON: ${error.message}`, {
      cause: error,
    });
  }
  return validateRegistry(parsed);
}

export function getExtensionCapabilities(extension) {
  return CAPABILITY_DEFINITIONS.filter((cap) => Boolean(extension?.[cap.key]));
}

export function getAvailableCapabilities(extensions) {
  return CAPABILITY_DEFINITIONS.filter((cap) =>
    extensions.some((ext) => Boolean(ext?.[cap.key])),
  );
}

export function buildInstallCommand(extension) {
  const source = extension?.repository || extension?.url || '';
  return source ? `m31a extensions install ${source}` : '';
}

export function getFeaturedExtensions(extensions) {
  return [...extensions]
    .filter((ext) => ext.featured)
    .sort((a, b) => a.rank - b.rank || a.extensionName.localeCompare(b.extensionName));
}

export function filterAndSortExtensions(
  extensions,
  { query = '', selectedCapabilities = [], sortBy = 'ranking' } = {},
) {
  const normalizedQuery = query.trim().toLowerCase();

  const filtered = extensions.filter((ext) => {
    if (selectedCapabilities.length > 0) {
      const hasAllCapabilities = selectedCapabilities.every((capId) => {
        const def = CAPABILITY_DEFINITIONS.find((c) => c.id === capId);
        return def ? Boolean(ext[def.key]) : false;
      });
      if (!hasAllCapabilities) return false;
    }

    if (!normalizedQuery) return true;

    const capabilityLabels = getExtensionCapabilities(ext).map((cap) => cap.label);
    const haystack = [
      ext.extensionName,
      ext.extensionDescription,
      ext.repoDescription,
      ext.author,
      ext.fullName,
      ...(ext.categories || []),
      ...(ext.tags || []),
      ...capabilityLabels,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });

  const sorted = [...filtered];
  if (sortBy === 'updated') {
    sorted.sort((a, b) => {
      const timeA = a.lastUpdated ? Date.parse(a.lastUpdated) : 0;
      const timeB = b.lastUpdated ? Date.parse(b.lastUpdated) : 0;
      if (timeB !== timeA) return timeB - timeA;
      return a.rank - b.rank;
    });
  } else if (sortBy === 'alphabetical') {
    sorted.sort((a, b) => a.extensionName.localeCompare(b.extensionName));
  } else {
    // Default ranking: featured first, then ascending rank, then alphabetical
    sorted.sort((a, b) => {
      if (Boolean(b.featured) !== Boolean(a.featured)) {
        return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
      }
      if (a.rank !== b.rank) return a.rank - b.rank;
      return a.extensionName.localeCompare(b.extensionName);
    });
  }

  return sorted;
}
