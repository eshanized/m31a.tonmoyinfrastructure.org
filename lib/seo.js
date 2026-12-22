import { siteConfig } from './site-config';

/**
 * Consistent per-route SEO metadata: canonical URL, Open Graph and Twitter.
 * Page titles use the root template (`%s | M31A`) from app/layout.jsx unless
 * `absoluteTitle` is supplied.
 */
export function createPageMetadata({
  title,
  absoluteTitle,
  description,
  path,
  type = 'website',
  keywords,
  ...rest
}) {
  const resolvedTitle = absoluteTitle || `${title} | ${siteConfig.name}`;

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: resolvedTitle,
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
          alt: resolvedTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: resolvedTitle,
      description,
      images: ['/twitter-image'],
    },
    robots: { index: true, follow: true },
    ...(keywords ? { keywords } : {}),
    ...rest,
  };
}

/** Build a schema.org BreadcrumbList JSON-LD object for inner pages. */
export function getBreadcrumbStructuredData(items = []) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.href.startsWith('http') ? item.href : `${siteConfig.url}${item.href}`,
    })),
  };
}

/** JSON-LD graph for the site, the distributed software product, and its organization. */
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
        name: siteConfig.name,
        alternateName: siteConfig.fullName,
        description: siteConfig.seoDescription,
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
        description: siteConfig.seoDescription,
        url: siteConfig.url,
        image: `${siteConfig.url}/images/start-screen.png`,
        screenshot: `${siteConfig.url}/images/start-screen.png`,
        downloadUrl: siteConfig.links.npm,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          url: `${siteConfig.url}/getting-started`,
        },
        author: {
          '@type': 'Person',
          name: siteConfig.author.name,
          url: siteConfig.author.url,
        },
        license: 'https://opensource.org/license/mit',
      },
      {
        '@type': 'Organization',
        '@id': orgId,
        name: siteConfig.author.organization,
        url: siteConfig.url,
        logo: {
          '@type': 'ImageObject',
          url: `${siteConfig.url}/brand/m31a-logo.svg`,
        },
        sameAs: [
          siteConfig.links.github,
          siteConfig.links.npm,
          siteConfig.links.docs,
        ],
        founder: {
          '@type': 'Person',
          name: siteConfig.author.name,
          url: siteConfig.author.url,
        },
      },
    ],
  };
}
