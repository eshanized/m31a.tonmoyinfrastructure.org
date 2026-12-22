import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT_DIR = process.cwd();

/**
 * Resolve a real last-modified Date for a route's source files using git commit
 * history first, then filesystem mtime, so sitemap lastmod stays grounded.
 */
export function getRealLastModified(relativePaths = []) {
  const candidates = Array.isArray(relativePaths) ? relativePaths : [relativePaths];
  let latestMs = 0;

  for (const relPath of candidates) {
    const absPath = path.join(/*turbopackIgnore: true*/ ROOT_DIR, relPath);
    if (!fs.existsSync(absPath)) continue;

    let timestampMs = 0;
    try {
      const iso = execFileSync('git', ['log', '-1', '--format=%cI', '--', relPath], {
        cwd: ROOT_DIR,
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore'],
      }).trim();
      if (iso) {
        const parsed = Date.parse(iso);
        if (!Number.isNaN(parsed)) timestampMs = parsed;
      }
    } catch {
      // Fallback to filesystem mtime when git history is unavailable
    }

    if (!timestampMs) {
      const stat = fs.statSync(absPath);
      timestampMs = stat.mtimeMs;
    }

    if (timestampMs > latestMs) {
      latestMs = timestampMs;
    }
  }

  return latestMs ? new Date(latestMs) : new Date();
}
