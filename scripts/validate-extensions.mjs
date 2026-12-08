#!/usr/bin/env node
import { loadExtensionRegistry, REGISTRY_PATH } from '../lib/extensions.js';

try {
  const { extensions } = loadExtensionRegistry({ registryPath: REGISTRY_PATH, strict: true });
  console.info(
    `Validated extension registry (${extensions.length} ${extensions.length === 1 ? 'entry' : 'entries'}) at ${REGISTRY_PATH}.`,
  );
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
