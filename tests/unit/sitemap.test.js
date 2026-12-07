import { describe, it, expect } from 'vitest';
import sitemap from '@/app/sitemap';
import { getPosts } from '@/lib/blog';
import { siteConfig } from '@/lib/site-config';

describe('sitemap generation', () => {
  it('includes the primary product and help routes', () => {
    const urls = sitemap().map((entry) => entry.url);
    for (const route of ['', '/features', '/getting-started', '/use-cases', '/security', '/integrations', '/architecture', '/tutorials/telegram-remote-assistant', '/blog']) {
      expect(urls).toContain(siteConfig.url + route);
    }
  });

  it('does not pretend unchanged static pages were modified at build time', () => {
    const entries = sitemap();
    const staticEntries = entries.filter((entry) => !entry.url.includes('/blog/'));
    expect(staticEntries.every((entry) => entry.lastModified === undefined)).toBe(true);
  });

  it('uses the publication or explicit update date for each published article', () => {
    const entries = sitemap();
    for (const post of getPosts()) {
      const entry = entries.find((item) => item.url === siteConfig.url + '/blog/' + post.slug);
      expect(entry).toBeDefined();
      expect(entry.lastModified.toISOString()).toBe(new Date(post.updated + 'T00:00:00Z').toISOString());
    }
  });
});
