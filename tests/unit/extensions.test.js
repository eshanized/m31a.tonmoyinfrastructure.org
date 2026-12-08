import { describe, it, expect } from 'vitest';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  buildInstallCommand,
  filterAndSortExtensions,
  getAvailableCapabilities,
  getExtensionBySlug,
  getExtensionCapabilities,
  getFeaturedExtensions,
  loadExtensionRegistry,
  parseAndValidateRegistry,
  REGISTRY_PATH,
  validateRegistry,
} from '@/lib/extensions';

function makeEntry(overrides = {}) {
  return {
    id: 'owner/ext-one',
    rank: 1,
    url: 'https://github.com/owner/ext-one',
    fullName: 'owner/ext-one',
    repoDescription: 'Repository description',
    stars: 0,
    lastUpdated: '2026-12-01T00:00:00Z',
    extensionName: 'ext-one',
    extensionVersion: '1.0.0',
    extensionDescription: 'Provides MCP tooling and skills for M31A.',
    avatarUrl: '',
    hasMCP: true,
    hasContext: false,
    hasHooks: false,
    hasSkills: true,
    hasCustomCommands: false,
    licenseKey: 'mit',
    ...overrides,
  };
}

describe('Extension registry loading and validation', () => {
  it('loads and validates the authoritative public/extensions/registry.json', () => {
    const { extensions, error } = loadExtensionRegistry({
      registryPath: REGISTRY_PATH,
      strict: true,
    });
    expect(error).toBeNull();
    expect(Array.isArray(extensions)).toBe(true);
  });

  it('rejects malformed JSON and non-array registries', () => {
    expect(() => parseAndValidateRegistry('{not valid json')).toThrow(
      /Invalid extension registry JSON/,
    );
    expect(() => parseAndValidateRegistry('{"extensions":[]}')).toThrow(
      /top-level array/,
    );
  });

  it('rejects duplicate IDs and duplicate slugs', () => {
    expect(() =>
      validateRegistry([
        makeEntry({ id: 'dup', extensionName: 'alpha' }),
        makeEntry({ id: 'dup', extensionName: 'beta' }),
      ]),
    ).toThrow(/duplicate "id"/);

    expect(() =>
      validateRegistry([
        makeEntry({ id: 'one', extensionName: 'same-name' }),
        makeEntry({ id: 'two', extensionName: 'same-name' }),
      ]),
    ).toThrow(/duplicate "slug"/);
  });

  it('rejects invalid URLs, versions, types, and optional fields', () => {
    expect(() =>
      validateRegistry([makeEntry({ url: 'javascript:alert(1)' })]),
    ).toThrow(/invalid repository\/source "url"/);

    expect(() =>
      validateRegistry([makeEntry({ extensionVersion: 'latest' })]),
    ).toThrow(/invalid "extensionVersion"/);

    expect(() =>
      validateRegistry([makeEntry({ hasMCP: 'yes' })]),
    ).toThrow(/must define boolean "hasMCP"/);

    expect(() =>
      validateRegistry([makeEntry({ hasAgents: 'true' })]),
    ).toThrow(/must define "hasAgents" as a boolean/);

    expect(() =>
      validateRegistry([makeEntry({ maintenance: 'unknown-tier' })]),
    ).toThrow(/invalid "maintenance" tier/);

    expect(() =>
      validateRegistry([makeEntry({ envVars: [{ name: '' }] })]),
    ).toThrow(/requires a non-empty "name"/);
  });

  it('accepts legacy entries without optional website metadata and preserves extended fields', () => {
    const validated = validateRegistry([
      makeEntry(),
      makeEntry({
        id: 'owner/ext-two',
        slug: 'custom-slug',
        rank: 2,
        extensionName: 'ext-two',
        extensionVersion: '2.1.0-beta.1',
        hasAgents: true,
        hasPolicies: true,
        hasThemes: true,
        featured: true,
        maintenance: 'official',
        author: 'Eshan Roy',
        authorUrl: 'https://github.com/eshanized',
        homepage: 'https://m31a.tonmoyinfrastructure.org',
        documentation: 'https://eshanized.is-a.dev/M31A/',
        tags: ['agents', 'security'],
        categories: ['Workflows'],
        compatibility: { m31a: '>=0.2.4' },
        configuration: ['Run m31a extensions config ext-two after install.'],
        envVars: [
          {
            name: 'EXT_API_KEY',
            description: 'Optional endpoint token',
            required: true,
            sensitive: true,
          },
        ],
      }),
    ]);

    expect(validated).toHaveLength(2);
    expect(validated[0].slug).toBe('ext-one');
    expect(validated[0].hasAgents).toBe(false);
    expect(validated[1].slug).toBe('custom-slug');
    expect(validated[1].hasAgents).toBe(true);
    expect(validated[1].hasPolicies).toBe(true);
    expect(validated[1].hasThemes).toBe(true);
    expect(validated[1].compatibility).toBe('>=0.2.4');
    expect(validated[1].envVars?.[0]).toEqual({
      name: 'EXT_API_KEY',
      description: 'Optional endpoint token',
      required: true,
      sensitive: true,
    });
  });

  it('returns error details in non-strict mode when registry file is invalid', () => {
    const tempDir = mkdtempSync(path.join(os.tmpdir(), 'm31a-ext-test-'));
    try {
      const badFile = path.join(tempDir, 'registry.json');
      writeFileSync(badFile, '{bad-json', 'utf8');
      const result = loadExtensionRegistry({ registryPath: badFile, strict: false });
      expect(result.extensions).toEqual([]);
      expect(result.error).toMatch(/Invalid extension registry JSON/);
    } finally {
      rmSync(tempDir, { recursive: true, force: true });
    }
  });
});

describe('Extension querying, filtering, sorting, and lookup', () => {
  const fixture = validateRegistry([
    makeEntry({
      id: 'ext-alpha',
      rank: 3,
      extensionName: 'alpha-tools',
      extensionDescription: 'Code search MCP integration',
      author: 'Alice',
      fullName: 'alice/alpha-tools',
      lastUpdated: '2026-11-15T00:00:00Z',
      hasMCP: true,
      hasSkills: false,
      tags: ['search', 'ripgrep'],
      categories: ['Developer Tools'],
    }),
    makeEntry({
      id: 'ext-beta',
      rank: 1,
      extensionName: 'beta-hooks',
      extensionDescription: 'Lifecycle guardrails and themes',
      author: 'Bob',
      fullName: 'bob/beta-hooks',
      lastUpdated: '2026-12-06T00:00:00Z',
      hasMCP: false,
      hasSkills: true,
      hasHooks: true,
      hasThemes: true,
      featured: true,
      tags: ['guardrails'],
    }),
    makeEntry({
      id: 'ext-gamma',
      rank: 2,
      extensionName: 'gamma-agents',
      extensionDescription: 'Multi-agent policy pack',
      author: 'Carol',
      fullName: 'carol/gamma-agents',
      lastUpdated: '2026-12-01T00:00:00Z',
      hasMCP: true,
      hasSkills: true,
      hasAgents: true,
      hasPolicies: true,
    }),
  ]);

  it('computes available capabilities present in the registry', () => {
    const caps = getAvailableCapabilities(fixture).map((c) => c.id);
    expect(caps).toEqual(['mcp', 'skills', 'agents', 'hooks', 'policies', 'themes']);
    expect(caps).not.toContain('commands');
    expect(caps).not.toContain('context');
  });

  it('extracts per-extension capabilities', () => {
    const caps = getExtensionCapabilities(fixture[2]).map((c) => c.label);
    expect(caps).toEqual(['MCP', 'Agent Skills', 'Agents', 'Policies']);
  });

  it('matches search across name, description, developer, repo, tags, categories, and capabilities', () => {
    expect(filterAndSortExtensions(fixture, { query: 'ripgrep' }).map((e) => e.id)).toEqual(['ext-alpha']);
    expect(filterAndSortExtensions(fixture, { query: 'alice' }).map((e) => e.id)).toEqual(['ext-alpha']);
    expect(filterAndSortExtensions(fixture, { query: 'developer tools' }).map((e) => e.id)).toEqual(['ext-alpha']);
    expect(filterAndSortExtensions(fixture, { query: 'themes' }).map((e) => e.id)).toEqual(['ext-beta']);
    expect(filterAndSortExtensions(fixture, { query: 'carol/gamma' }).map((e) => e.id)).toEqual(['ext-gamma']);
  });

  it('filters by single and multiple capabilities', () => {
    expect(
      filterAndSortExtensions(fixture, { selectedCapabilities: ['mcp'] }).map((e) => e.id),
    ).toEqual(['ext-gamma', 'ext-alpha']);

    expect(
      filterAndSortExtensions(fixture, { selectedCapabilities: ['mcp', 'agents'] }).map((e) => e.id),
    ).toEqual(['ext-gamma']);
  });

  it('sorts by ranking (featured first), updated date, and alphabetical', () => {
    expect(
      filterAndSortExtensions(fixture, { sortBy: 'ranking' }).map((e) => e.id),
    ).toEqual(['ext-beta', 'ext-gamma', 'ext-alpha']);

    expect(
      filterAndSortExtensions(fixture, { sortBy: 'updated' }).map((e) => e.id),
    ).toEqual(['ext-beta', 'ext-gamma', 'ext-alpha']);

    expect(
      filterAndSortExtensions(fixture, { sortBy: 'alphabetical' }).map((e) => e.id),
    ).toEqual(['ext-alpha', 'ext-beta', 'ext-gamma']);
  });

  it('selects featured extensions cleanly', () => {
    expect(getFeaturedExtensions(fixture).map((e) => e.id)).toEqual(['ext-beta']);
  });

  it('builds real M31A install commands and safely rejects invalid detail slugs', () => {
    expect(buildInstallCommand(fixture[0])).toBe(
      'm31a extensions install https://github.com/owner/ext-one',
    );
    expect(buildInstallCommand(null)).toBe('');

    const tempDir = mkdtempSync(path.join(os.tmpdir(), 'm31a-ext-lookup-'));
    try {
      const regFile = path.join(tempDir, 'registry.json');
      writeFileSync(regFile, JSON.stringify(fixture), 'utf8');
      expect(getExtensionBySlug('beta-hooks', { registryPath: regFile })?.id).toBe('ext-beta');
      expect(getExtensionBySlug('unknown-slug', { registryPath: regFile })).toBeNull();
      expect(getExtensionBySlug('../etc/passwd', { registryPath: regFile })).toBeNull();
    } finally {
      rmSync(tempDir, { recursive: true, force: true });
    }
  });
});
