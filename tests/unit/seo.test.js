import { describe, it, expect } from 'vitest';
import { createPageMetadata, getBreadcrumbStructuredData, getStructuredData } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';
import robots from '@/app/robots';

describe('SEO metadata helpers', () => {
  it('creates canonical, Open Graph and Twitter metadata for a route', () => {
    const metadata = createPageMetadata({
      title: 'Features & M31A Impact Engine',
      description: 'M31A feature catalog.',
      path: '/features',
    });

    expect(metadata.title).toBe('Features & M31A Impact Engine');
    expect(metadata.alternates.canonical).toBe('/features');
    expect(metadata.openGraph.url).toBe(`${siteConfig.url}/features`);
    expect(metadata.openGraph.title).toBe(`Features & M31A Impact Engine | ${siteConfig.name}`);
    expect(metadata.openGraph.images[0].url).toBe('/opengraph-image.png');
    expect(metadata.openGraph.images[0].width).toBe(1200);
    expect(metadata.openGraph.images[0].height).toBe(630);
    expect(metadata.twitter.card).toBe('summary_large_image');
    expect(metadata.twitter.creator).toBe('@eshanized');
    expect(metadata.twitter.images).toContain('/twitter-image.png');
    expect(metadata.alternates.types['application/rss+xml']).toBe(`${siteConfig.url}/feed.xml`);
    expect(metadata.robots.googleBot['max-image-preview']).toBe('large');
  });

  it('does not put unsupported script fields in Next.js metadata', () => {
    const metadata = createPageMetadata({ title: 'Getting Started', description: 'Install M31A.', path: '/getting-started' });
    expect(metadata.scripts).toBeUndefined();
    expect(metadata.alternates.canonical).toBe('/getting-started');
  });

  it('configures robots.txt for search and AI crawlers without bogus disallow paths', () => {
    const value = robots();
    const agents = value.rules.map((r) => r.userAgent);
    expect(agents).toEqual(
      expect.arrayContaining([
        'Googlebot',
        'Bingbot',
        'OAI-SearchBot',
        'ChatGPT-User',
        'PerplexityBot',
        'ClaudeBot',
        'Google-Extended',
        '*',
      ]),
    );
    for (const rule of value.rules) {
      expect(rule.allow).toBe('/');
      expect(rule.disallow).toBeUndefined();
    }
    expect(value.sitemap).toBe(siteConfig.url + '/sitemap.xml');
    expect(value).not.toHaveProperty('indexNow');
  });

  it('builds JSON-LD describing the site, product, organization, and breadcrumbs', () => {
    const data = getStructuredData();
    const types = data['@graph'].map((node) => node['@type']);

    expect(data['@context']).toBe('https://schema.org');
    expect(types).toEqual(expect.arrayContaining(['WebSite', 'SoftwareApplication', 'Organization']));

    const software = data['@graph'].find((node) => node['@type'] === 'SoftwareApplication');
    expect(software.softwareVersion).toBe(siteConfig.version);
    expect(software.downloadUrl).toBe(siteConfig.links.npm);
    expect(software.offers.price).toBe('0');
    expect(software).not.toHaveProperty('aggregateRating');

    const org = data['@graph'].find((node) => node['@type'] === 'Organization');
    expect(org.logo.url).toBe(`${siteConfig.url}/brand/m31a-logo.svg`);
    expect(org.sameAs).toContain(siteConfig.links.github);

    const crumbs = getBreadcrumbStructuredData([
      { name: 'Home', href: '/' },
      { name: 'Help', href: '/help' },
    ]);
    expect(crumbs['@type']).toBe('BreadcrumbList');
    expect(crumbs.itemListElement).toHaveLength(2);
    expect(crumbs.itemListElement[1].item).toBe(`${siteConfig.url}/help`);
  });
});
