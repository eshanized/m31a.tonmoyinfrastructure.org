import { getChangelog } from '@/lib/github';
import { getNpmLatestVersion } from '@/lib/npm';
import { createPageMetadata, getBreadcrumbStructuredData } from '@/lib/seo';
import ChangelogContent from '@/components/changelog/ChangelogContent';
import JsonLd from '@/components/seo/JsonLd';

/** Page-specific structured data: ReleaseNotes for each version */
export function generateChangelogStructuredData(releases) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: releases.map((rel, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'SoftwareApplication',
        name: `M31A ${rel.version || rel.tag_name}`,
        applicationCategory: 'DeveloperApplication',
        softwareVersion: rel.version || rel.tag_name,
        datePublished: rel.date,
        description: rel.name || rel.title,
        releaseNotes: (rel.highlights || []).join('. '),
        url: rel.html_url,
      },
    })),
  };
}

export const metadata = createPageMetadata({
  title: 'Changelog & Release History',
  description:
    'Complete M31A version history, release notes, security updates, and downloadable installers synced directly from GitHub Releases.',
  path: '/changelog',
  keywords: ['M31A releases', 'M31A changelog', 'AI coding agent updates'],
});

const breadcrumbData = getBreadcrumbStructuredData([
  { name: 'Home', href: '/' },
  { name: 'Changelog', href: '/changelog' },
]);

export default async function ChangelogPage() {
  const [releases, npmVersion] = await Promise.all([
    getChangelog(),
    getNpmLatestVersion(),
  ]);

  const structuredData = generateChangelogStructuredData(releases);

  return (
    <>
      <JsonLd data={structuredData} />
      <JsonLd data={breadcrumbData} />
      <ChangelogContent initialReleases={releases} initialNpmVersion={npmVersion} />
    </>
  );
}
