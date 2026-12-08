import { siteConfig } from '@/lib/site-config';
import { getPosts } from '@/lib/blog';
import { getExtensions } from '@/lib/extensions';

export const dynamic = 'force-static';

export default function sitemap() {
  const baseUrl = siteConfig.url;
  const coreRoutes = [
    '', '/features', '/extensions', '/getting-started', '/use-cases', '/security',
    '/integrations', '/architecture', '/about', '/blog',
    '/tutorials/telegram-remote-assistant',
    '/announcements', '/changelog', '/community',
  ].map((route) => ({ url: baseUrl + route }));

  const articleRoutes = getPosts().map((post) => ({
    url: baseUrl + '/blog/' + post.slug,
    lastModified: new Date(post.updated + 'T00:00:00Z'),
  }));

  const extensionRoutes = getExtensions().map((ext) => ({
    url: baseUrl + '/extensions/' + ext.slug,
    ...(ext.lastUpdated ? { lastModified: new Date(ext.lastUpdated) } : {}),
  }));

  return [...coreRoutes, ...articleRoutes, ...extensionRoutes];
}
