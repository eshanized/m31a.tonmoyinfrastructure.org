/**
 * Cloudflare Worker for m31a.tonmoyinfrastructure.org
 * 
 * Deploy this worker to apply security headers and CSP to the GitHub Pages site.
 * 
 * Deployment:
 * 1. Go to Cloudflare Dashboard > Workers & Pages > Create Worker
 * 2. Paste this code
 * 3. Add route: m31a.tonmoyinfrastructure.org/*
 * 4. Deploy
 * 
 * Or use wrangler:
 *   npm install -g wrangler
 *   wrangler login
 *   wrangler deploy
 */

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const hostname = url.hostname;

    // Only apply to our domain
    if (!hostname.endsWith('m31a.tonmoyinfrastructure.org')) {
      return fetch(request);
    }

    const pathname = url.pathname;

    // Canonical redirect for /docs paths (GitHub Pages ignores next.config.mjs redirects)
    if (pathname === '/docs' || pathname.startsWith('/docs/')) {
      return Response.redirect('https://eshanized.is-a.dev/M31A/', 301);
    }

    // Fetch from origin (GitHub Pages)
    const response = await fetch(request);

    // Clone response to modify headers
    const newHeaders = new Headers(response.headers);

    // Security Headers
    newHeaders.set('X-DNS-Prefetch-Control', 'on');
    newHeaders.set('X-Content-Type-Options', 'nosniff');
    newHeaders.set('X-Frame-Options', 'DENY');
    newHeaders.set('Referrer-Policy', 'strict-origin-when-cross-origin');
    newHeaders.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');

    // HSTS - 1 year, include subdomains, preload eligible
    newHeaders.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');

    // Content Security Policy
    // NOTE: 'unsafe-inline' in script-src is still required for JSON-LD via dangerouslySetInnerHTML.
    // Theme detection script has been externalized to /theme-script.js.
    // 'unsafe-eval' may be needed for Next.js development (not production).
    const csp = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://avatars.githubusercontent.com https://img.shields.io",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: https:",
      "font-src 'self' data:",
      "connect-src 'self' https://api.github.com https://api.npmjs.org https://registry.npmjs.org",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join('; ');

    newHeaders.set('Content-Security-Policy', csp);

    // Cache control for static assets
    if (pathname.startsWith('/_next/static/') ||
        pathname.startsWith('/images/') ||
        pathname.startsWith('/videos/') ||
        pathname.startsWith('/brand/') ||
        pathname.startsWith('/opengraph-image') ||
        pathname.startsWith('/twitter-image') ||
        pathname.match(/\.(woff2?|avif|webp|png|jpg|jpeg|gif|svg|ico|mp4)$/)) {
      newHeaders.set('Cache-Control', 'public, max-age=31536000, immutable');
    }

    // Ensure proper MIME type for extensionless OG/Twitter images and RSS feed
    if (pathname === '/opengraph-image' || pathname === '/twitter-image') {
      newHeaders.set('Content-Type', 'image/png');
    }
    if (pathname === '/feed.xml') {
      newHeaders.set('Content-Type', 'application/rss+xml; charset=utf-8');
      newHeaders.set('Cache-Control', 'public, max-age=3600');
    }

    // HTML pages - no cache, must revalidate
    if (pathname.endsWith('.html') || pathname === '/' || pathname.endsWith('/')) {
      newHeaders.set('Cache-Control', 'public, max-age=0, must-revalidate');
    }

    // Sitemap, robots, indexnow - cache for 1 hour
    if (pathname === '/sitemap.xml' || pathname === '/robots.txt' || pathname === '/indexnow.txt') {
      newHeaders.set('Cache-Control', 'public, max-age=3600');
    }

    // Mutable extension registry JSON - short cache with revalidation
    if (pathname === '/extensions/registry.json') {
      newHeaders.set('Cache-Control', 'public, max-age=300, must-revalidate');
      newHeaders.set('Content-Type', 'application/json; charset=utf-8');
    }

    // Official cross-platform installer scripts - short cache, plain text UTF-8
    if (pathname === '/install.sh' || pathname === '/install.ps1' || pathname === '/install.cmd') {
      newHeaders.set('Cache-Control', 'public, max-age=300, must-revalidate');
      newHeaders.set('Content-Type', 'text/plain; charset=utf-8');
    }

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: newHeaders,
    });
  },
};