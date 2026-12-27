#!/usr/bin/env node
/**
 * Generate public/llms.txt automatically on every build, keeping it concise
 * (< 150 lines) and grounded in the site's current routes, help guides, and posts.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { siteConfig } from '../lib/site-config.js';
import { getHelpArticles } from '../lib/help.js';
import { getPosts } from '../lib/blog.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_FILE = path.join(__dirname, '..', 'public', 'llms.txt');

function main() {
  const base = siteConfig.url;
  const helpArticles = getHelpArticles();
  const recentPosts = getPosts().slice(0, 6);

  const lines = [
    `# ${siteConfig.name}`,
    '',
    `> We distribute ${siteConfig.name} (${siteConfig.fullName}), an open-source, MIT-licensed terminal AI coding agent built by ${siteConfig.author.name}. It runs locally via npm and native OS installers (.msi, .exe, .dmg, .pkg, .deb, .rpm, Arch, Chocolatey) with M31A Impact dependency analysis, Engineering Workspace (.m31a/.space/), 7 model providers, sandboxing, MCP, and Telegram remote control.`,
    '',
    '## Key Pages',
    `- [Overview](${base}/): Product overview, interactive Ink TUI workbench, and OS-native installer dock.`,
    `- [Install M31A](${base}/install): Official cross-platform installers (install.sh, install.ps1, install.cmd), SHA-256 verification, platform matrix, and troubleshooting.`,
    `- [Features](${base}/features): Technical breakdown of M31A Impact, Engineering Workspace, providers, History V2, LSP, and sandboxing.`,
    `- [Getting Started](${base}/getting-started): Installation steps for npx, npm, Chocolatey, MSI, DMG, DEB, RPM, Arch, and provider setup.`,
    `- [Developer Workflows](${base}/use-cases): Practical workflows for Impact tracing, Telegram control, debugging, worktrees, and CI.`,
    `- [Security & Execution Controls](${base}/security): Workspace trust, four approval modes, AppContainer, Seatbelt, and container isolation.`,
    `- [Providers & Integrations](${base}/integrations): NVIDIA NIM, Groq, OpenRouter, TokenRouter, OrcaRouter, Cloudflare Workers AI, MCP, ACP, and Lightpanda.`,
    `- [Architecture](${base}/architecture): TypeScript npm-workspaces monorepo topology and public engineering roadmap.`,
    `- [Extensions Catalogue](${base}/extensions): Browse and install community extensions bundling MCP servers, skills, hooks, and policies.`,
    `- [Telegram Remote Guide](${base}/tutorials/telegram-remote-assistant): Step-by-step setup for pairing Telegram with the local M31A gateway.`,
    `- [Announcements](${base}/announcements): Official release dispatches, distribution updates, and security notes.`,
    `- [Changelog](${base}/changelog): Release history and downloadable assets synced from GitHub Releases.`,
    `- [Engineering Journal](${base}/blog): Technical engineering notes and release deep-dives.`,
    `- [About M31A](${base}/about): Project origin story, architecture overview, and MIT licensing.`,
    `- [Community](${base}/community): GitHub repository, issue tracker, discussions, and contributing guidelines.`,
    '',
    '## Help & Buying Guides',
    `- [Help Index](${base}/help): Plain-English answers on pricing ($0 MIT), installers, setup, included tools, and comparisons.`,
    ...helpArticles.map(
      (article) => `- [${article.question}](${base}/help/${article.slug}): ${article.description}`,
    ),
    '',
    '## Recent Engineering Articles',
    ...recentPosts.map(
      (post) => `- [${post.title}](${base}/blog/${post.slug}): ${post.description}`,
    ),
    '',
  ];

  if (lines.length >= 150) {
    throw new Error(`Generated llms.txt has ${lines.length} lines; must remain under 150 lines.`);
  }

  fs.writeFileSync(OUT_FILE, `${lines.join('\n')}`, 'utf8');
  console.info(`Generated public/llms.txt (${lines.length} lines).`);
}

main();
