import { siteConfig } from '@/lib/site-config';

export const dynamic = 'force-static';

const DISALLOW_PATHS = ['/admin', '/login', '/cart', '/account', '/search', '/api/'];

export default function robots() {
  return {
    rules: [
      { userAgent: 'Googlebot', allow: '/', disallow: DISALLOW_PATHS },
      { userAgent: 'Bingbot', allow: '/', disallow: DISALLOW_PATHS },
      { userAgent: 'OAI-SearchBot', allow: '/', disallow: DISALLOW_PATHS },
      { userAgent: 'ChatGPT-User', allow: '/', disallow: DISALLOW_PATHS },
      { userAgent: 'PerplexityBot', allow: '/', disallow: DISALLOW_PATHS },
      { userAgent: 'ClaudeBot', allow: '/', disallow: DISALLOW_PATHS },
      { userAgent: 'Google-Extended', allow: '/', disallow: DISALLOW_PATHS },
      { userAgent: '*', allow: '/', disallow: DISALLOW_PATHS },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
