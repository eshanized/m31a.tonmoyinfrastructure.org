import { siteConfig } from '@/lib/site-config';

export const dynamic = 'force-static';

// robots.txt controls crawling, not whether a crawled URL is indexed.
// The wildcard rule also applies to search crawlers such as OAI-SearchBot.
export default function robots() {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/'] }],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
