import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import PageHeader from '@/components/ui/PageHeader';
import FeaturesExplorer from '@/components/pages/FeaturesExplorer';
import Reveal from '@/components/fx/Reveal';
import JsonLd from '@/components/seo/JsonLd';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '@/lib/site-config';
import { createPageMetadata, getBreadcrumbStructuredData } from '@/lib/seo';

/** Page-specific structured data describing the product's published capabilities. */
export function generateFeaturesStructuredData() {
  const features = [
    'M31A Impact static dependency analysis and LCOV execution coverage mapping',
    'Engineering Workspace (.m31a/.space/) for specs, ADRs, tasks, and validation fingerprints',
    'Multi-provider inference across NVIDIA NIM, Groq, OpenRouter, TokenRouter, OrcaRouter, Cloudflare Workers AI, and custom endpoints',
    'Telegram Remote Assistant (m31a remote) with inline approvals and local key isolation',
    'Codebase exploration, native LSP, Chrome Browser Agent, and patch-based editing',
    'Branch-aware History V2 session history, /rewind, OpenCode continuation (/opencode), and context compression',
    'Git worktrees, four approval modes, Seatbelt, fail-closed Windows AppContainer, and container sandboxing',
    'Headless CI execution (text, JSON, stream-json), MCP servers, Skills, Hooks, and ACP',
    'OS-native installers (.msi, .exe, .pkg, .dmg, .deb, .rpm, Arch, Chocolatey) and npm distribution',
  ];

  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': siteConfig.url + '#software',
    name: siteConfig.fullName,
    url: siteConfig.url,
    description: siteConfig.description,
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Linux, macOS, Windows',
    runtimePlatform: 'Node.js 20+ for npm installations',
    softwareVersion: siteConfig.version,
    license: 'https://opensource.org/license/mit',
    featureList: features,
  };
}

const featuresStructuredData = generateFeaturesStructuredData();
const breadcrumbData = getBreadcrumbStructuredData([
  { name: 'Home', href: '/' },
  { name: 'Features', href: '/features' },
]);

export const metadata = createPageMetadata({
  title: 'Features & M31A Impact Engine',
  description:
    'Explore M31A Impact dependency analysis, Engineering Workspace, 7 model providers, History V2, native LSP, sandboxing, MCP, and headless CI.',
  path: '/features',
});

export default function FeaturesPage() {
  return (
    <div className="w-full bg-background">
      <JsonLd data={featuresStructuredData} />
      <JsonLd data={breadcrumbData} />

      <PageHeader
        eyebrow="Capabilities · @m31a/core & @m31a/cli"
        title="A capable terminal agent with guardrails you control"
        description="Every capability shares one TypeScript core runtime — available interactively in the Ink TUI, remotely over Telegram, headlessly in CI, or over ACP."
        badges={
          <>
            <Badge variant="accent" size="sm">9 core subsystems</Badge>
            <Badge variant="default" size="sm">v{siteConfig.version}</Badge>
          </>
        }
        actions={
          <>
            <Button href="/getting-started" variant="accent" size="md" icon={ArrowRight} iconPosition="right">
              Install M31A
            </Button>
            <Button
              href={`${siteConfig.links.docs}docs/reference/cli`}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              size="md"
            >
              CLI reference
            </Button>
          </>
        }
      />

      <div className="py-12 md:py-16">
        <Container size="default">
          <Reveal>
            <FeaturesExplorer />
          </Reveal>
        </Container>
      </div>
    </div>
  );
}
