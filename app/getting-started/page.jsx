import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import PageHeader from '@/components/ui/PageHeader';
import QuickInstallPill from '@/components/hero/QuickInstallPill';
import GettingStartedClient from '@/components/pages/GettingStartedClient';
import Reveal from '@/components/fx/Reveal';
import JsonLd from '@/components/seo/JsonLd';
import { createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

export const metadata = createPageMetadata({
  title: 'Getting Started with M31A',
  description:
    'Install M31A via OS-native binaries (.msi, .exe, .dmg, .pkg, .deb, .rpm, Arch), Chocolatey, or npm, configure NVIDIA NIM, Groq, OpenRouter, TokenRouter, OrcaRouter, or Cloudflare Workers AI, and start your first terminal coding-agent session.',
  path: '/getting-started',
  keywords: ['install M31A', 'M31A quickstart', 'M31A binaries', 'TokenRouter', 'OrcaRouter', 'Cloudflare Workers AI', 'terminal AI coding agent'],
});

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'TechArticle',
  headline: 'Getting Started with M31A',
  description: 'Install M31A via OS-native installers or npm, configure a model provider, and start a coding-agent session.',
  mainEntityOfPage: siteConfig.url + '/getting-started',
  about: { '@type': 'SoftwareApplication', name: siteConfig.fullName, url: siteConfig.url },
  author: { '@type': 'Person', name: siteConfig.author.name, url: siteConfig.author.url },
  publisher: { '@type': 'Organization', name: siteConfig.author.organization, url: 'https://tonmoyinfrastructure.org' },
};

export default function GettingStartedPage() {
  return (
    <div className="w-full bg-background">
      <JsonLd data={structuredData} />

      <PageHeader
        eyebrow={`Quickstart · v${siteConfig.version}`}
        title="Start using M31A in your terminal"
        description="Install via npx, npm, or an OS-native package, authenticate your model provider, and launch M31A inside any repository."
        badges={
          <>
            <Badge variant="accent" size="sm">SEA Native &amp; npm</Badge>
            <Badge variant="default" size="sm">Node.js 20+ for npm</Badge>
          </>
        }
        actions={<QuickInstallPill command={siteConfig.installCommand} />}
      />

      <div className="py-12 md:py-16">
        <Container size="default">
          <Reveal>
            <GettingStartedClient />
          </Reveal>
        </Container>
      </div>
    </div>
  );
}
