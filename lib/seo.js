import { siteConfig } from './site-config';

export const DEFAULT_OG_IMAGE = '/opengraph-image.png';
export const DEFAULT_TWITTER_IMAGE = '/twitter-image.png';
export const TWITTER_CREATOR = '@eshanized';

export const DEFAULT_ROBOTS = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    'max-video-preview': -1,
    'max-image-preview': 'large',
    'max-snippet': -1,
  },
};

export const DEFAULT_ALTERNATE_TYPES = {
  'application/rss+xml': `${siteConfig.url}/feed.xml`,
};

/**
 * Consistent per-route SEO metadata: canonical URL, RSS alternate link,
 * Open Graph, Twitter (with creator handle), and robots directives.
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
  image = DEFAULT_OG_IMAGE,
  twitterImage = DEFAULT_TWITTER_IMAGE,
  imageAlt,
  ...rest
}) {
  const resolvedTitle = absoluteTitle || `${title} | ${siteConfig.name}`;
  const canonicalUrl = path === '/' ? siteConfig.url : `${siteConfig.url}${path}`;

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: {
      canonical: path,
      types: DEFAULT_ALTERNATE_TYPES,
    },
    openGraph: {
      title: resolvedTitle,
      description,
      url: canonicalUrl,
      siteName: siteConfig.name,
      locale: 'en_US',
      type,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: imageAlt || resolvedTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: resolvedTitle,
      description,
      creator: TWITTER_CREATOR,
      images: [twitterImage],
    },
    robots: DEFAULT_ROBOTS,
    ...(keywords ? { keywords } : {}),
    ...rest,
  };
}

/** Reference the canonical Organization entity emitted in the global JSON-LD graph. */
export function getOrganizationRef() {
  return { '@id': `${siteConfig.url}#organization` };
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
        runtimePlatform: 'Node.js 22+',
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
          url: `${siteConfig.url}/install`,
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
