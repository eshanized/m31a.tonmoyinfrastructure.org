import { siteConfig } from '@/lib/site-config';
import { getPosts } from '@/lib/blog';

export const dynamic = 'force-static';

export default function sitemap() {
  const baseUrl = siteConfig.url;
  const coreRoutes = [
    '',
    '/features',
    '/architecture',
    '/about',
    '/blog',
    '/announcements',
    '/changelog',
    '/community',
  ].map((route) => ({
    url: baseUrl + route,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'daily' : 'weekly',
    priority: route === '' ? 1.0 : route === '/blog' ? 0.9 : 0.8,
  }));

  const articleRoutes = getPosts().map((post) => ({
    url: baseUrl + '/blog/' + post.slug,
    lastModified: new Date(post.updated + 'T00:00:00Z'),
    changeFrequency: 'monthly',
    priority: post.featured ? 0.85 : 0.7,
  }));

  return [...coreRoutes, ...articleRoutes];
}
