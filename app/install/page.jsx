import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import PageHeader from '@/components/ui/PageHeader';
import Reveal from '@/components/fx/Reveal';
import JsonLd from '@/components/seo/JsonLd';
import InstallPageClient from '@/components/pages/InstallPageClient';
import { getLatestRelease } from '@/lib/github';
import { createPageMetadata, getBreadcrumbStructuredData, getOrganizationRef } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';
import { MIN_GLIBC_VERSION, MIN_NODE_VERSION } from '@/lib/install-config';

export const metadata = createPageMetadata({
  absoluteTitle: 'Install M31A — Linux, macOS, Windows & WSL',
  description:
    'Install M31A on Linux, macOS, Windows, and WSL via SHA-256-verified scripts (install.sh, install.ps1, install.cmd), native packages, or npm.',
  path: '/install',
  keywords: [
    'install M31A',
    'M31A installer',
    'install.sh',
    'install.ps1',
    'install.cmd',
    'M31A Linux',
    'M31A macOS',
    'M31A Windows',
    'M31A WSL',
  ],
});

const breadcrumbData = getBreadcrumbStructuredData([
  { name: 'Home', href: '/' },
  { name: 'Install', href: '/install' },
]);

export default async function InstallPage() {
  const latestRelease = await getLatestRelease();
  const latestVersion = latestRelease?.tag_name?.replace(/^v/, '') || siteConfig.version;

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: 'Install M31A Across Linux, macOS, Windows, and WSL',
    description:
      'Official cross-platform installation instructions using install.sh, install.ps1, and install.cmd with SHA-256 verification.',
    mainEntityOfPage: `${siteConfig.url}/install`,
    about: { '@id': `${siteConfig.url}#software` },
    author: { '@type': 'Person', name: siteConfig.author.name, url: siteConfig.author.url },
    publisher: getOrganizationRef(),
    isPartOf: { '@id': `${siteConfig.url}#website` },
    inLanguage: 'en-US',
  };

  return (
    <div className="w-full bg-background">
      <JsonLd data={structuredData} />
      <JsonLd data={breadcrumbData} />

      <PageHeader
        eyebrow={`Official Installer · v${latestVersion}`}
        title="Install M31A on your platform"
        description="Use one official, SHA-256-verified command on Linux, macOS, Windows, or WSL — no manual asset selection or preinstalled Node.js required."
        badges={
          <>
            <Badge variant="accent" size="sm">SHA-256 Verified</Badge>
            <Badge variant="default" size="sm">glibc &gt;= {MIN_GLIBC_VERSION} · Node.js &gt;= {MIN_NODE_VERSION} for npm</Badge>
          </>
        }
      />

      <div className="py-12 md:py-16">
        <Container size="default">
          <Reveal>
            <InstallPageClient initialRelease={latestRelease} />
          </Reveal>
        </Container>
      </div>
    </div>
  );
}
