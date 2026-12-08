import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import ExtensionsCatalogue from '@/components/extensions/ExtensionsCatalogue';
import ExtensionDetailView from '@/components/extensions/ExtensionDetailView';
import { validateRegistry } from '@/lib/extensions-shared';

const FIXTURE_EXTENSIONS = validateRegistry([
  {
    id: 'ext-one',
    rank: 2,
    url: 'https://github.com/example/m31a-mcp-git',
    fullName: 'example/m31a-mcp-git',
    repoDescription: 'Git MCP server for M31A',
    stars: 0,
    lastUpdated: '2026-12-02T00:00:00Z',
    extensionName: 'm31a-mcp-git',
    extensionVersion: '1.2.0',
    extensionDescription: 'Read-only git history and diff tools over MCP.',
    avatarUrl: '',
    hasMCP: true,
    hasContext: false,
    hasHooks: false,
    hasSkills: false,
    hasCustomCommands: false,
    licenseKey: 'mit',
    license: 'MIT',
    author: 'Example Maintainer',
    authorUrl: 'https://github.com/example',
    homepage: 'https://example.dev/m31a-mcp-git',
    documentation: 'https://example.dev/m31a-mcp-git/docs',
    tags: ['git', 'mcp'],
    featured: false,
    maintenance: 'community',
    compatibility: '>=0.2.3',
    configuration: ['Enable read-only git repository access in workspace settings.'],
    envVars: [
      {
        name: 'GIT_DEFAULT_BRANCH',
        description: 'Default base branch for diff comparison',
        required: false,
        sensitive: false,
      },
    ],
  },
  {
    id: 'ext-two',
    rank: 1,
    url: 'https://github.com/example/m31a-security-hooks',
    fullName: 'example/m31a-security-hooks',
    repoDescription: 'Security hooks & policy presets',
    stars: 0,
    lastUpdated: '2026-12-06T00:00:00Z',
    extensionName: 'm31a-security-hooks',
    extensionVersion: '0.4.0',
    extensionDescription: 'Lifecycle hooks and policy presets for strict reviews.',
    avatarUrl: '',
    hasMCP: false,
    hasContext: true,
    hasHooks: true,
    hasSkills: true,
    hasCustomCommands: false,
    hasPolicies: true,
    licenseKey: 'apache-2.0',
    license: 'Apache-2.0',
    author: 'M31A Team',
    featured: true,
    maintenance: 'official',
  },
]);

describe('Extensions Catalogue & Detail Integration', () => {
  beforeEach(() => {
    Object.assign(navigator, {
      clipboard: {
        writeText: vi.fn().mockImplementation(() => Promise.resolve()),
      },
    });
  });

  it('renders empty registry state with contribution links when registry has zero entries', () => {
    render(<ExtensionsCatalogue extensions={[]} />);

    expect(screen.getByText(/0 published extensions/i)).toBeInTheDocument();
    expect(screen.getByText(/No extensions published yet/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Submit the first extension/i })).toHaveAttribute(
      'href',
      '#contribute',
    );
  });

  it('renders invalid registry error state when registryError is provided', () => {
    render(
      <ExtensionsCatalogue
        extensions={[]}
        registryError="Registry entry[0] is missing required field"
      />,
    );

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText(/Invalid extension registry data/i)).toBeInTheDocument();
    expect(screen.getByText(/Registry entry\[0\] is missing required field/i)).toBeInTheDocument();
  });

  it('renders featured and all extensions, filters by search and capability, and sorts', () => {
    render(<ExtensionsCatalogue extensions={FIXTURE_EXTENSIONS} />);

    expect(screen.getByText(/2 published extensions/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Featured extensions/i })).toBeInTheDocument();
    expect(screen.getAllByText('m31a-security-hooks').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('m31a-mcp-git')).toBeInTheDocument();

    // Filter by MCP capability
    const mcpButton = screen.getByRole('button', { name: 'MCP' });
    fireEvent.click(mcpButton);
    expect(mcpButton).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('m31a-mcp-git')).toBeInTheDocument();
    expect(screen.queryByText('m31a-security-hooks')).not.toBeInTheDocument();

    // Combine with Hooks capability -> empty category combination state
    fireEvent.click(screen.getByRole('button', { name: 'Hooks' }));
    expect(screen.getByText(/No extensions match the selected capabilities/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Show all extensions/i }));
    expect(screen.getAllByText('m31a-security-hooks').length).toBeGreaterThanOrEqual(1);

    // Search interaction & no search results state
    const searchInput = screen.getByRole('searchbox', { name: /Search extensions/i });
    fireEvent.change(searchInput, { target: { value: 'nonexistent-query' } });
    expect(screen.getByText(/No extensions match your search/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Clear filters/i }));
    expect(screen.getByText('m31a-mcp-git')).toBeInTheDocument();

    // Sort interaction (scoped to All extensions section)
    const allSection = screen.getByRole('heading', { name: /All extensions/i }).closest('section');
    const sortSelect = screen.getByLabelText(/Sort by/i);
    fireEvent.change(sortSelect, { target: { value: 'alphabetical' } });
    const cardLinks = within(allSection).getAllByRole('link', { name: /m31a-/i });
    expect(cardLinks[0]).toHaveTextContent('m31a-mcp-git');
    expect(cardLinks[1]).toHaveTextContent('m31a-security-hooks');
  });

  it('copies the real M31A install command from ExtensionCard', () => {
    render(<ExtensionsCatalogue extensions={[FIXTURE_EXTENSIONS[0]]} />);

    const copyBtn = screen.getByRole('button', {
      name: /Copy install command for m31a-mcp-git/i,
    });
    fireEvent.click(copyBtn);
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith(
      'm31a extensions install https://github.com/example/m31a-mcp-git',
    );
    expect(screen.getByText('Copied')).toBeInTheDocument();
  });

  it('renders ExtensionDetailView with metadata, capabilities, configuration, envVars, and security notice', () => {
    render(<ExtensionDetailView extension={FIXTURE_EXTENSIONS[0]} />);

    expect(screen.getByRole('heading', { level: 1, name: 'm31a-mcp-git' })).toBeInTheDocument();
    expect(screen.getByText(/Third-party extension security notice/i)).toBeInTheDocument();
    expect(screen.getByText('>=0.2.3')).toBeInTheDocument();
    expect(screen.getAllByText('MIT').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('GIT_DEFAULT_BRANCH')).toBeInTheDocument();
    expect(
      screen.getByText(/Enable read-only git repository access/i),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Source repository/i })).toHaveAttribute(
      'href',
      'https://github.com/example/m31a-mcp-git',
    );
    expect(screen.getByRole('link', { name: /Documentation/i })).toHaveAttribute(
      'href',
      'https://example.dev/m31a-mcp-git/docs',
    );
    expect(screen.getByRole('link', { name: /Homepage/i })).toHaveAttribute(
      'href',
      'https://example.dev/m31a-mcp-git',
    );
  });

  it('rejects unknown extension slugs with notFound and empty metadata', async () => {
    const pageMod = await import('@/app/extensions/[slug]/page');
    await expect(
      pageMod.default({ params: Promise.resolve({ slug: 'does-not-exist' }) }),
    ).rejects.toThrow(/NEXT_HTTP_ERROR_FALLBACK;404|NEXT_NOT_FOUND/);
    await expect(
      pageMod.generateMetadata({ params: Promise.resolve({ slug: 'does-not-exist' }) }),
    ).resolves.toEqual({});
  });
});
