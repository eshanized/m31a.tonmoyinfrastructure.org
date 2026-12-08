import { readFileSync } from 'node:fs';
import path from 'node:path';
import {
  parseAndValidateRegistry,
  SLUG_PATTERN,
} from './extensions-shared.js';

export * from './extensions-shared.js';

export const REGISTRY_PATH = path.join(
  process.cwd(),
  'public',
  'extensions',
  'registry.json',
);

/**
 * Reads and validates `public/extensions/registry.json` from disk.
 * When `strict` is true (default), throws on malformed JSON or invalid entries.
 * When `strict` is false, returns `{ extensions, error }` for graceful UI handling.
 */
export function loadExtensionRegistry({ registryPath = REGISTRY_PATH, strict = true } = {}) {
  try {
    const raw = readFileSync(/*turbopackIgnore: true*/ registryPath, 'utf8');
    const extensions = parseAndValidateRegistry(raw);
    return { extensions, error: null };
  } catch (error) {
    if (strict) {
      throw error;
    }
    return {
      extensions: [],
      error: error instanceof Error ? error.message : String(error),
    };
  }
}

export function getExtensions(options) {
  return loadExtensionRegistry({ ...options, strict: true }).extensions;
}

export function getExtensionBySlug(slug, options) {
  if (typeof slug !== 'string' || !SLUG_PATTERN.test(slug)) return null;
  return getExtensions(options).find((ext) => ext.slug === slug) || null;
}
