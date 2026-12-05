import { siteConfig } from './site-config';

/**
 * Consistent per-route SEO metadata: canonical URL, Open Graph and Twitter.
 * Page titles still use the root template from app/layout.jsx.
 */
export function createPageMetadata({ title, description, path, type = 'website', keywords, ...rest }) {
  const pageTitle = `${title} | ${siteConfig.name}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: pageTitle,
      description,
      url: `${siteConfig.url}${path}`,
      siteName: siteConfig.name,
      locale: 'en_US',
      type,
      images: [
        {
          url: '/opengraph-image',
          width: 1200,
          height: 630,
          alt: pageTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description,
      images: ['/twitter-image'],
    },
    robots: { index: true, follow: true },
    ...(keywords ? { keywords } : {}),
    ...rest,
  };
}

/** JSON-LD graph for the site, the product and its maintainer. */
export function getStructuredData(version = siteConfig.version) {
  const siteId = `${siteConfig.url}#website`;
  const orgId = `${siteConfig.url}#organization`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': siteId,
        url: siteConfig.url,
        name: siteConfig.fullName,
        description: siteConfig.description,
        inLanguage: 'en-US',
        publisher: { '@id': orgId },
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${siteConfig.url}#software`,
        name: siteConfig.name,
        alternateName: 'm31a',
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Linux, macOS, Windows',
        runtimePlatform: 'Node.js 20+',
        softwareVersion: version,
        description: siteConfig.description,
        url: siteConfig.url,
        downloadUrl: siteConfig.links.npm,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        author: {
          '@type': 'Person',
          name: siteConfig.author.name,
          url: siteConfig.author.url,
        },
        license: 'MIT',
      },
      {
        '@type': 'Organization',
        '@id': orgId,
        name: siteConfig.author.organization,
        url: 'https://tonmoyinfrastructure.org',
        founder: {
          '@type': 'Person',
          name: siteConfig.author.name,
          url: siteConfig.author.url,
        },
      },
    ],
  };
}
