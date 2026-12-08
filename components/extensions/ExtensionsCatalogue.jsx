'use client';

import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ExternalLink,
  FolderGit2,
  Package,
  Search,
  ShieldAlert,
  Sparkles,
  X,
} from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import CodeBlock from '@/components/ui/CodeBlock';
import ExtensionCard from '@/components/extensions/ExtensionCard';
import {
  filterAndSortExtensions,
  getAvailableCapabilities,
  getFeaturedExtensions,
} from '@/lib/extensions-shared';
import { siteConfig } from '@/lib/site-config';

const SORT_OPTIONS = [
  { id: 'ranking', label: 'Default ranking' },
  { id: 'updated', label: 'Recently updated' },
  { id: 'alphabetical', label: 'Alphabetical (A-Z)' },
];

export default function ExtensionsCatalogue({
  extensions = [],
  registryError = null,
}) {
  const [query, setQuery] = useState('');
  const [selectedCapabilities, setSelectedCapabilities] = useState([]);
  const [sortBy, setSortBy] = useState('ranking');

  const availableCapabilities = useMemo(
    () => getAvailableCapabilities(extensions),
    [extensions],
  );

  const featuredExtensions = useMemo(
    () => getFeaturedExtensions(extensions),
    [extensions],
  );

  const visibleExtensions = useMemo(
    () =>
      filterAndSortExtensions(extensions, {
        query,
        selectedCapabilities,
        sortBy,
      }),
    [extensions, query, selectedCapabilities, sortBy],
  );

  const hasActiveFilters = query.trim().length > 0 || selectedCapabilities.length > 0;
  const showFeaturedSection =
    !registryError &&
    featuredExtensions.length > 0 &&
    !hasActiveFilters;

  const toggleCapability = (capabilityId) => {
    setSelectedCapabilities((prev) =>
      prev.includes(capabilityId)
        ? prev.filter((id) => id !== capabilityId)
        : [...prev, capabilityId],
    );
  };

  const resetFilters = () => {
    setQuery('');
    setSelectedCapabilities([]);
  };

  return (
    <div className="w-full bg-background">
      <PageHeader
        eyebrow="M31A / Official Extension Catalogue"
        title="Discover and install M31A extensions"
        description="Browse validated M31A extensions bundling MCP servers, Agent Skills, agents, lifecycle hooks, custom commands, context files, policies, and themes."
        badges={
          <>
            <Badge variant="accent" size="sm" className="tabular-nums">
              {extensions.length} published {extensions.length === 1 ? 'extension' : 'extensions'}
            </Badge>
            <a
              href="/extensions/registry.json"
              className="badge badge-sm hover:border-border-strong"
            >
              registry.json
            </a>
          </>
        }
        actions={
          <>
            <Button
              href="#contribute"
              variant="accent"
              size="md"
              icon={ArrowRight}
              iconPosition="right"
            >
              Submit an extension
            </Button>
            <Button
              href={`${siteConfig.links.docs}docs/reference/extension-manifest`}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              size="md"
              icon={ExternalLink}
              iconPosition="right"
            >
              Manifest specification
            </Button>
          </>
        }
      >
        <div className="max-w-2xl">
          <label
            htmlFor="extension-search-input"
            className="flex items-center gap-2.5 w-full min-h-[44px] rounded-[10px] border border-border bg-surface px-3.5 focus-within:border-accent transition-colors"
          >
            <Search className="w-4 h-4 text-foreground-subtle shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <span className="sr-only">Search extensions</span>
            <input
              id="extension-search-input"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search extensions by name, developer, repository, tag, or capability..."
              className="w-full min-w-0 bg-transparent border-0 outline-none text-sm text-foreground placeholder:text-foreground-subtle"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search query"
                className="p-1 text-foreground-subtle hover:text-foreground transition-colors"
              >
                <X className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            )}
          </label>
        </div>
      </PageHeader>

      <div className="py-10 md:py-14">
        <Container size="default" className="space-y-12">
          {registryError ? (
            <Card
              variant="default"
              role="alert"
              className="p-6 sm:p-8 border-warning/40 bg-warning-subtle/30"
            >
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-warning shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                <div className="space-y-2 min-w-0">
                  <h2 className="text-lg font-display font-medium text-foreground">
                    Invalid extension registry data
                  </h2>
                  <p className="text-sm text-foreground-muted">
                    The extension registry failed schema validation and cannot be rendered until the malformed entry is corrected.
                  </p>
                  <p className="text-xs font-mono text-foreground-subtle break-words">
                    {registryError}
                  </p>
                </div>
              </div>
            </Card>
          ) : (
            <>
              {/* Filter & Sort Controls */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-border">
                <div
                  className="flex flex-wrap items-center gap-2"
                  role="group"
                  aria-label="Filter extensions by capability"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedCapabilities([])}
                    aria-pressed={selectedCapabilities.length === 0}
                    className={
                      selectedCapabilities.length === 0
                        ? 'blog-filter is-active'
                        : 'blog-filter'
                    }
                  >
                    All Extensions
                  </button>

                  {availableCapabilities.map((cap) => {
                    const active = selectedCapabilities.includes(cap.id);
                    return (
                      <button
                        key={cap.id}
                        type="button"
                        onClick={() => toggleCapability(cap.id)}
                        aria-pressed={active}
                        className={active ? 'blog-filter is-active' : 'blog-filter'}
                      >
                        {cap.label}
                      </button>
                    );
                  })}
                </div>

                {extensions.length > 0 && (
                  <div className="flex items-center gap-2 shrink-0">
                    <label
                      htmlFor="extension-sort-select"
                      className="text-xs font-mono text-foreground-subtle whitespace-nowrap"
                    >
                      Sort by
                    </label>
                    <select
                      id="extension-sort-select"
                      value={sortBy}
                      onChange={(event) => setSortBy(event.target.value)}
                      className="h-9 rounded-[6px] border border-border bg-surface px-2.5 text-xs font-medium text-foreground focus:border-accent focus:outline-none"
                    >
                      {SORT_OPTIONS.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              {/* Featured Extensions */}
              {showFeaturedSection && (
                <section aria-labelledby="featured-extensions-heading" className="space-y-5">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-accent shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <h2 id="featured-extensions-heading" className="text-xl font-display font-medium text-foreground">
                      Featured extensions
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {featuredExtensions.map((ext) => (
                      <ExtensionCard key={ext.id} extension={ext} />
                    ))}
                  </div>
                </section>
              )}

              {/* All Extensions / Empty States */}
              <section aria-labelledby="all-extensions-heading" className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-mono text-accent mb-1">Catalogue index</p>
                    <h2 id="all-extensions-heading" className="text-2xl font-display font-medium text-foreground">
                      All extensions
                    </h2>
                  </div>
                  {extensions.length > 0 && (
                    <p className="text-xs font-mono text-foreground-subtle tabular-nums">
                      Showing {visibleExtensions.length} of {extensions.length}
                    </p>
                  )}
                </div>

                {extensions.length === 0 ? (
                  <div className="rounded-[14px] border border-dashed border-border-strong bg-surface p-8 sm:p-10 text-center space-y-4">
                    <div className="mx-auto w-10 h-10 rounded-[10px] bg-surface-muted border border-border flex items-center justify-center">
                      <Package className="w-5 h-5 text-accent" strokeWidth={1.5} aria-hidden="true" />
                    </div>
                    <div className="max-w-xl mx-auto space-y-2">
                      <h3 className="text-lg font-display font-medium text-foreground">
                        No extensions published yet
                      </h3>
                      <p className="text-sm text-foreground-muted leading-relaxed">
                        The official M31A registry currently contains zero published community entries. Only verified repositories with valid <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-surface-muted border border-border">m31a-extension.json</code> manifests are listed here.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                      <Button href="#contribute" variant="accent" size="md" icon={ArrowRight} iconPosition="right">
                        Submit the first extension
                      </Button>
                      <Button
                        href={`${siteConfig.links.docs}docs/tutorials/custom-extension`}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="outline"
                        size="md"
                      >
                        Build a custom extension
                      </Button>
                    </div>
                  </div>
                ) : visibleExtensions.length === 0 ? (
                  <div className="blog-empty">
                    <Search aria-hidden="true" />
                    <p className="font-medium text-foreground">
                      {query.trim()
                        ? 'No extensions match your search.'
                        : 'No extensions match the selected capabilities.'}
                    </p>
                    <p className="text-sm text-foreground-muted max-w-md">
                      {query.trim()
                        ? 'Try a different extension name, developer, repository, or clear active capability filters.'
                        : 'Select fewer capability filters or return to all extensions.'}
                    </p>
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="blog-read-link"
                    >
                      {query.trim() ? 'Clear filters' : 'Show all extensions'}
                      <ArrowRight aria-hidden="true" />
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {visibleExtensions.map((ext) => (
                      <ExtensionCard key={ext.id} extension={ext} />
                    ))}
                  </div>
                )}
              </section>
            </>
          )}

          {/* Terminal Discovery + Submission & Governance */}
          <section
            id="contribute"
            aria-labelledby="contribute-heading"
            className="pt-8 border-t border-border grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
          >
            <Card variant="default" className="lg:col-span-7 p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-accent">
                <FolderGit2 className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <span>Publish &amp; CLI Discovery</span>
              </div>
              <h2 id="contribute-heading" className="text-xl sm:text-2xl font-display font-medium text-foreground">
                Submit an extension to the catalogue
              </h2>
              <p className="text-sm text-foreground-muted leading-relaxed">
                Extensions are distributed directly from public Git repositories containing a validated{' '}
                <code className="font-mono text-xs px-1 py-0.5 rounded bg-surface-muted border border-border">
                  m31a-extension.json
                </code>{' '}
                manifest and an OSI-approved license. Both the website and M31A&apos;s built-in{' '}
                <code className="font-mono text-xs px-1 py-0.5 rounded bg-surface-muted border border-border">
                  /extensions explore
                </code>{' '}
                command read directly from{' '}
                <code className="font-mono text-xs px-1 py-0.5 rounded bg-surface-muted border border-border">
                  registry.json
                </code>
                .
              </p>

              <ul className="space-y-2 text-sm text-foreground-muted list-disc pl-5">
                <li>
                  Scaffold and validate locally with <code className="font-mono text-xs">m31a extensions new</code> and{' '}
                  <code className="font-mono text-xs">m31a extensions validate &lt;path&gt;</code>.
                </li>
                <li>
                  Open a pull request adding your entry to{' '}
                  <code className="font-mono text-xs">public/extensions/registry.json</code> in{' '}
                  <span className="font-mono text-xs">eshanized/m31a.tonmoyinfrastructure.org</span>, or open an issue on GitHub to request listing, updates, or removal.
                </li>
                <li>
                  Entries must pass automated JSON schema, URL, semver, and capability metadata validation before publication.
                </li>
              </ul>

              <CodeBlock
                code={`# Scaffold and validate your extension locally\nm31a extensions new my-extension\nm31a extensions validate ./my-extension\n\n# Install any extension from its Git repository\nm31a extensions install https://github.com/owner/repo`}
                language="bash"
                filename="extensions-workflow.sh"
              />

              <div className="flex flex-wrap gap-3 pt-1">
                <Button
                  href="https://github.com/eshanized/m31a.tonmoyinfrastructure.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="accent"
                  size="md"
                  icon={ExternalLink}
                  iconPosition="right"
                >
                  Submit via Pull Request
                </Button>
                <Button
                  href={siteConfig.links.extensionSubmissionIssue}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                  size="md"
                >
                  Request listing via Issue
                </Button>
              </div>
            </Card>

            <Card variant="soft" className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-5">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono text-warning">
                  <ShieldAlert className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <span>Governance &amp; Security Notice</span>
                </div>
                <h3 className="text-lg font-display font-medium text-foreground">
                  Catalogue listing is not a security audit
                </h3>
                <p className="text-sm text-foreground-muted leading-relaxed">
                  Entries in this catalogue are checked for valid manifest and registry metadata, not audited for code safety. Extensions can execute MCP servers, lifecycle hooks, and custom commands with local user privileges.
                </p>

                <dl className="space-y-3 pt-2 border-t border-border text-xs">
                  <div>
                    <dt className="font-mono font-medium text-foreground">M31A Official</dt>
                    <dd className="text-foreground-muted mt-0.5">
                      Maintained directly within the M31A project repositories.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono font-medium text-foreground">Community</dt>
                    <dd className="text-foreground-muted mt-0.5">
                      Maintained by external contributors; inspect the source repository before installing.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono font-medium text-foreground">Local controls</dt>
                    <dd className="text-foreground-muted mt-0.5">
                      All installations go through M31A&apos;s workspace trust, consent prompts, integrity hashes, and{' '}
                      <code className="font-mono">security.allowedExtensions</code> / <code className="font-mono">security.blockGitExtensions</code> policies.
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="pt-4 border-t border-border flex flex-wrap gap-4 text-xs">
                <a
                  href={`${siteConfig.links.docs}docs/guides/extensions`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-accent hover:underline inline-flex items-center gap-1"
                >
                  <span>Extension guide</span>
                  <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                </a>
                <a
                  href={siteConfig.links.security}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground-muted hover:text-foreground inline-flex items-center gap-1"
                >
                  <span>Security policy</span>
                  <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>
            </Card>
          </section>
        </Container>
      </div>
    </div>
  );
}
