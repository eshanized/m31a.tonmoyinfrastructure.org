import { getPosts } from '@/lib/blog';
import { siteConfig } from '@/lib/site-config';

export const dynamic = 'force-static';

function escapeXml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export function GET() {
  const posts = getPosts();
  const latestTimestamp = posts.reduce((latest, post) => {
    const ms = Date.parse((post.updated || post.date) + 'T00:00:00Z');
    return !Number.isNaN(ms) && ms > latest ? ms : latest;
  }, 0);
  const lastBuildDate = latestTimestamp ? new Date(latestTimestamp).toUTCString() : new Date().toUTCString();
  const items = posts.map((post) => [
    '<item>',
    '<title>' + escapeXml(post.title) + '</title>',
    '<link>' + escapeXml(siteConfig.url + '/blog/' + post.slug) + '</link>',
    '<guid isPermaLink="true">' + escapeXml(siteConfig.url + '/blog/' + post.slug) + '</guid>',
    '<description>' + escapeXml(post.description) + '</description>',
    '<pubDate>' + new Date(post.date + 'T00:00:00Z').toUTCString() + '</pubDate>',
    '<category>' + escapeXml(post.category) + '</category>',
    '</item>',
  ].join('')).join('\n');

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '<channel>',
    '<title>' + escapeXml(siteConfig.name + ' Engineering Journal') + '</title>',
    '<link>' + escapeXml(siteConfig.url + '/blog') + '</link>',
    '<atom:link href="' + escapeXml(siteConfig.url + '/feed.xml') + '" rel="self" type="application/rss+xml" />',
    '<description>Technical articles and engineering notes from the M31A project.</description>',
    '<language>en-US</language>',
    '<lastBuildDate>' + lastBuildDate + '</lastBuildDate>',
    items,
    '</channel>',
    '</rss>',
  ].join('\n');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
