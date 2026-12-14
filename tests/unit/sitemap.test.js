import { describe, it, expect } from 'vitest';
import sitemap from '@/app/sitemap';
import { getPosts } from '@/lib/blog';
import { getExtensions } from '@/lib/extensions';
import { getHelpArticles } from '@/lib/help';
import { siteConfig } from '@/lib/site-config';

describe('sitemap generation', () => {
  it('includes the primary product, help, and AEO guide routes', () => {
    const urls = sitemap().map((entry) => entry.url);
    for (const route of [
      '',
      '/features',
      '/extensions',
      '/getting-started',
      '/use-cases',
      '/security',
      '/integrations',
      '/architecture',
      '/tutorials/telegram-remote-assistant',
      '/blog',
      '/help',
    ]) {
      expect(urls).toContain(siteConfig.url + route);
    }

    for (const article of getHelpArticles()) {
      expect(urls).toContain(`${siteConfig.url}/help/${article.slug}`);
    }
  });

  it('includes a valid real lastModified Date on every sitemap entry', () => {
    const entries = sitemap();
    expect(entries.length).toBeGreaterThan(0);
    for (const entry of entries) {
      expect(entry.lastModified).toBeInstanceOf(Date);
      expect(Number.isNaN(entry.lastModified.getTime())).toBe(false);
    }
  });

  it('uses the publication or explicit update date for each published article', () => {
    const entries = sitemap();
    for (const post of getPosts()) {
      const entry = entries.find((item) => item.url === siteConfig.url + '/blog/' + post.slug);
      expect(entry).toBeDefined();
      expect(entry.lastModified.toISOString()).toBe(new Date(post.updated + 'T00:00:00Z').toISOString());
    }
  });

  it('includes every published extension detail page and excludes unpublished paths', () => {
    const entries = sitemap();
    const extensions = getExtensions();
    for (const ext of extensions) {
      const entry = entries.find((item) => item.url === siteConfig.url + '/extensions/' + ext.slug);
      expect(entry).toBeDefined();
    }
    expect(entries.some((item) => item.url.includes('__empty__'))).toBe(false);
  });
});
