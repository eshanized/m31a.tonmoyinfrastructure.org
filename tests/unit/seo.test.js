import { describe, it, expect } from 'vitest';
import { createPageMetadata, getStructuredData } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';
import robots from '@/app/robots';

describe('SEO metadata helpers', () => {
  it('creates canonical, Open Graph and Twitter metadata for a route', () => {
    const metadata = createPageMetadata({
      title: 'Features & Capabilities',
      description: 'M31A feature catalog.',
      path: '/features',
    });

    expect(metadata.title).toBe('Features & Capabilities');
    expect(metadata.alternates.canonical).toBe('/features');
    expect(metadata.openGraph.url).toBe(`${siteConfig.url}/features`);
    expect(metadata.openGraph.title).toBe(`Features & Capabilities | ${siteConfig.name}`);
    expect(metadata.openGraph.images[0].url).toBe('/opengraph-image');
    expect(metadata.twitter.card).toBe('summary_large_image');
    expect(metadata.twitter.images).toContain('/twitter-image');
  });

  it('does not put unsupported script fields in Next.js metadata', () => {
    const metadata = createPageMetadata({ title: 'Getting Started', description: 'Install M31A.', path: '/getting-started' });
    expect(metadata.scripts).toBeUndefined();
    expect(metadata.alternates.canonical).toBe('/getting-started');
  });

  it('uses only supported robots directives', () => {
    const value = robots();
    expect(value.rules).toEqual([{ userAgent: '*', allow: '/', disallow: ['/api/'] }]);
    expect(value.sitemap).toBe(siteConfig.url + '/sitemap.xml');
    expect(value).not.toHaveProperty('indexNow');
  });

  it('builds JSON-LD describing the site, product and maintainer', () => {
    const data = getStructuredData();
    const types = data['@graph'].map((node) => node['@type']);

    expect(data['@context']).toBe('https://schema.org');
    expect(types).toEqual(expect.arrayContaining(['WebSite', 'SoftwareApplication', 'Organization']));

    const software = data['@graph'].find((node) => node['@type'] === 'SoftwareApplication');
    expect(software.softwareVersion).toBe(siteConfig.version);
    expect(software.downloadUrl).toBe(siteConfig.links.npm);
    expect(software.offers.price).toBe('0');
  });
});
