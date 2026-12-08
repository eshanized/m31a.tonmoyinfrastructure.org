import { notFound } from 'next/navigation';
import JsonLd from '@/components/seo/JsonLd';
import ExtensionDetailView from '@/components/extensions/ExtensionDetailView';
import { getExtensionBySlug, getExtensions } from '@/lib/extensions';
import { createPageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

export const dynamicParams = false;

export function generateStaticParams() {
  const extensions = getExtensions();
  if (extensions.length > 0) {
    return extensions.map((ext) => ({ slug: ext.slug }));
  }
  // Next.js `output: 'export'` requires at least one param when building static HTML.
  // This sentinel resolves to notFound() and is cleaned up in postbuild when the registry is empty.
  if (process.env.NEXT_EXPORT === 'true' || process.env.GITHUB_ACTIONS === 'true') {
    return [{ slug: '__empty__' }];
  }
  return [];
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const extension = getExtensionBySlug(slug);
  if (!extension) return {};

  return createPageMetadata({
    title: `${extension.extensionName} — M31A Extension`,
    description: extension.extensionDescription,
    path: `/extensions/${extension.slug}`,
    keywords: [
      extension.extensionName,
      'M31A extension',
      ...(extension.tags || []),
      ...(extension.categories || []),
    ],
  });
}

export default async function ExtensionDetailPage({ params }) {
  const { slug } = await params;
  const extension = getExtensionBySlug(slug);
  if (!extension) notFound();

  const repositoryUrl = extension.repository || extension.url;
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: extension.extensionName,
    description: extension.extensionDescription,
    softwareVersion: extension.extensionVersion,
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Linux, macOS, Windows',
    url: `${siteConfig.url}/extensions/${extension.slug}`,
    codeRepository: repositoryUrl,
    ...(extension.license || extension.licenseKey
      ? { license: extension.license || extension.licenseKey }
      : {}),
    ...(extension.author
      ? {
          author: {
            '@type': 'Person',
            name: extension.author,
            ...(extension.authorUrl ? { url: extension.authorUrl } : {}),
          },
        }
      : {}),
  };

  return (
    <>
      <JsonLd data={structuredData} />
      <ExtensionDetailView extension={extension} />
    </>
  );
}
