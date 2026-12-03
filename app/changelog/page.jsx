import { getChangelog } from '@/lib/github';
import { getNpmLatestVersion } from '@/lib/npm';
import { createPageMetadata } from '@/lib/seo';
import ChangelogContent from '@/components/changelog/ChangelogContent';

/** Page-specific structured data: ReleaseNotes for each version */
export function generateChangelogStructuredData(releases) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: releases.map((rel, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'SoftwareVersion',
        name: `M31A ${rel.version || rel.tag_name}`,
        version: rel.version || rel.tag_name,
        datePublished: rel.date,
        description: rel.name || rel.title,
        releaseNotes: (rel.highlights || []).join('. '),
        url: rel.html_url,
      },
    })),
  };
}

export async function generateMetadata() {
  const releases = await getChangelog();
  const structuredData = generateChangelogStructuredData(releases);

  return createPageMetadata({
    title: 'Changelog & Release History',
    description:
      'Complete release notes and version history for the M31A agentic coding terminal, dynamically synchronized from GitHub Releases.',
    path: '/changelog',
    scripts: [
      {
        type: 'application/ld+json',
        children: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        id: 'changelog-structured-data',
      },
    ],
  });
}

export default async function ChangelogPage() {
  const [releases, npmVersion] = await Promise.all([
    getChangelog(),
    getNpmLatestVersion(),
  ]);

  return <ChangelogContent initialReleases={releases} initialNpmVersion={npmVersion} />;
}
