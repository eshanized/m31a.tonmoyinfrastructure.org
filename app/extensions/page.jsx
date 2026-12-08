import JsonLd from '@/components/seo/JsonLd';
import ExtensionsCatalogue from '@/components/extensions/ExtensionsCatalogue';
import { getExtensions, REGISTRY_PUBLIC_URL } from '@/lib/extensions';
import { createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

export const metadata = createPageMetadata({
  title: 'Extensions Catalogue',
  description:
    'Discover, inspect, and install M31A extensions bundling MCP servers, Agent Skills, agents, lifecycle hooks, custom commands, context files, policies, and themes.',
  path: '/extensions',
  keywords: [
    'M31A extensions',
    'M31A extension catalogue',
    'MCP servers',
    'Agent Skills',
    'M31A plugins',
    'terminal AI extensions',
  ],
});

export default function ExtensionsPage() {
  const extensions = getExtensions();

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'M31A Extensions Catalogue',
    description: metadata.description,
    url: `${siteConfig.url}/extensions`,
    isPartOf: {
      '@type': 'WebSite',
      '@id': `${siteConfig.url}#website`,
      name: siteConfig.fullName,
      url: siteConfig.url,
    },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: extensions.length,
      itemListElement: extensions.map((ext, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${siteConfig.url}/extensions/${ext.slug}`,
        name: ext.extensionName,
      })),
    },
    distribution: {
      '@type': 'DataDownload',
      encodingFormat: 'application/json',
      contentUrl: REGISTRY_PUBLIC_URL,
    },
  };

  return (
    <>
      <JsonLd data={structuredData} />
      <ExtensionsCatalogue extensions={extensions} />
    </>
  );
}
