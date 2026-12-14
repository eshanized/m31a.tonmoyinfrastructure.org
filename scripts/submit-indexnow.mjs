#!/usr/bin/env node
/**
 * Post-deploy IndexNow submission script for Bing, Yandex, and participating
 * search engines. Reads the public verification key from public/<key>.txt and
 * submits the site's public URLs to https://api.indexnow.org/indexnow.
 *
 * Usage:
 *   node scripts/submit-indexnow.mjs --dry-run
 *   node scripts/submit-indexnow.mjs
 *   node scripts/submit-indexnow.mjs https://m31a.tonmoyinfrastructure.org/help
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { siteConfig } from '../lib/site-config.js';
import { getHelpArticles } from '../lib/help.js';
import { getPosts } from '../lib/blog.js';
import { getExtensions } from '../lib/extensions.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.join(__dirname, '..');
const INDEXNOW_KEY = fs.readFileSync(path.join(ROOT_DIR, 'public', 'indexnow.txt'), 'utf8').trim();
const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';

function collectDefaultUrls() {
  const base = siteConfig.url;
  const staticRoutes = [
    '',
    '/features',
    '/extensions',
    '/getting-started',
    '/use-cases',
    '/security',
    '/integrations',
    '/architecture',
    '/about',
    '/blog',
    '/help',
    '/tutorials/telegram-remote-assistant',
    '/announcements',
    '/changelog',
    '/community',
  ].map((route) => `${base}${route}`);

  const helpUrls = getHelpArticles().map((item) => `${base}/help/${item.slug}`);
  const blogUrls = getPosts().map((post) => `${base}/blog/${post.slug}`);
  const extensionUrls = getExtensions().map((ext) => `${base}/extensions/${ext.slug}`);

  return [...staticRoutes, ...helpUrls, ...blogUrls, ...extensionUrls];
}

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const explicitUrls = args.filter((arg) => arg.startsWith('http://') || arg.startsWith('https://'));
  const urlList = explicitUrls.length > 0 ? explicitUrls : collectDefaultUrls();

  const payload = {
    host: new URL(siteConfig.url).host,
    key: INDEXNOW_KEY,
    keyLocation: `${siteConfig.url}/${INDEXNOW_KEY}.txt`,
    urlList,
  };

  if (dryRun) {
    console.info(JSON.stringify(payload, null, 2));
    return;
  }

  const response = await fetch(INDEXNOW_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const body = await response.text();
    console.error(`IndexNow submission failed (${response.status}): ${body}`);
    process.exit(1);
  }

  console.info(`IndexNow submitted ${urlList.length} URLs (HTTP ${response.status}).`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
