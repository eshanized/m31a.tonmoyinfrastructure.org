#!/usr/bin/env node
/**
 * Post-build script to inject page-specific JSON-LD structured data into HTML files.
 * Run after `pnpm build` for static export.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { getChangelog } from '../lib/github.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(__dirname, '..', 'out');

function generateFeaturesStructuredData() {
  const features = [
    {
      '@type': 'SoftwareFeature',
      name: 'M31A Impact Static Dependency Analysis',
      description:
        'Build an incremental local dependency graph using TypeScript AST, JSON manifest parsing, and Python lexical extraction, with LCOV coverage mapping.',
      featureList: [
        '/impact status, /impact index, /impact file, /impact symbol, /impact diff, and /impact explain',
        'impact_analysis agent tool available in default and read-only plan modes',
        'Maps coverage/lcov.info line hits onto affected files and symbols',
        'Directional conflict checks before parallel agent_team tasks',
      ],
    },
    {
      '@type': 'SoftwareFeature',
      name: 'Multi-Provider Models & Web Retrieval',
      description:
        'Run against NVIDIA NIM, Groq, OpenRouter, TokenRouter, or custom OpenAI-compatible endpoints, plus Exa web search and optional Lightpanda JavaScript rendering.',
      featureList: [
        'Interactive /auth and /model browsing with fuzzy search and favorites',
        'm31a models providers and m31a models list --all',
        'Source-backed web_search via Exa (EXA_API_KEY)',
        'Optional Lightpanda renderer for web_fetch with private-network blocking',
      ],
    },
    {
      '@type': 'SoftwareFeature',
      name: 'Telegram Remote Assistant',
      description:
        'Control local M31A coding sessions from a private Telegram chat while source code, shell execution, sandboxes, and API keys remain on your machine.',
      featureList: [
        'Guided setup via m31a remote setup with 256-bit gateway secret',
        'Telegram Serverless and Self-Hosted Cloud Relay (m31a remote connect)',
        'Streams ACP progress and inline Approve / Deny tool call buttons',
        '/pair, /new, /status, /cancel, and /model commands in Telegram',
      ],
    },
    {
      '@type': 'SoftwareFeature',
      name: 'Codebase Exploration & Editing',
      description:
        'Read, search, and modify real code with tools the agent proposes and you approve via ripgrep, glob, targeted reads, and structured patches.',
      featureList: [
        'list_directory, glob, grep_search, read_file, and read_many_files',
        'write_file, replace, and apply_patch for multi-file changes',
        'run_shell_command plus background process monitoring',
        'Native LSP diagnostics and symbol checks',
      ],
    },
    {
      '@type': 'SoftwareFeature',
      name: 'History V2 & Context Lifecycle',
      description:
        'Branch-aware local SQLite session history, checkpoints, rewind, and automatic context compression keep long tasks recoverable.',
      featureList: [
        'Branch-aware /resume session browser and /rewind conversation branching',
        'Automatic context compression preserving goals and edited files',
        'SQLite full-text search across previous sessions',
        'Workspace instructions from M31A.md and include directories',
      ],
    },
    {
      '@type': 'SoftwareFeature',
      name: 'Approval Modes, Worktrees & Sandboxing',
      description:
        'Every tool call passes workspace trust, approval-mode, policy, and optional Seatbelt or container isolation before execution.',
      featureList: [
        'Four approval modes: default, auto_edit, yolo, and plan',
        'Isolated git worktrees for parallel or experimental refactors',
        'macOS Seatbelt profiles: permissive, restrictive, and strict',
        'Docker, Podman, and LXC container sandboxing on macOS and Linux',
      ],
    },
  ];

  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: features.map((feature, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'SoftwareFeature',
        name: feature.name,
        description: feature.description,
        featureList: feature.featureList,
      },
    })),
  };
}

function generateArchitectureStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: 'M31A Architecture & Monorepo',
    description:
      'How M31A is built: an npm-workspaces TypeScript monorepo with @m31a/cli, @m31a/core, @m31a/genai, @m31a/devtools, @m31a/test-utils, and Telegram remote integrations.',
    author: {
      '@type': 'Person',
      name: 'Eshan Roy',
      url: 'https://github.com/eshanized',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Tonmoy Infrastructure & Vision',
      url: 'https://tonmoyinfrastructure.org',
    },
    datePublished: '2026-11-30',
    dateModified: '2026-12-04',
    articleSection: 'Software Architecture',
    keywords: 'M31A, TypeScript, monorepo, npm workspaces, M31A Impact, NVIDIA NIM, Groq, OpenRouter, TokenRouter, Ink TUI',
    about: {
      '@type': 'SoftwareApplication',
      name: 'M31A',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'macOS, Linux, Windows, Node.js 20+',
    },
    hasPart: [
      {
        '@type': 'SoftwareModule',
        name: '@m31a/cli',
        description: 'Ink/React terminal UI, yargs command parsing, slash commands, ACP, hub, schedules, and remote CLI.',
      },
      {
        '@type': 'SoftwareModule',
        name: '@m31a/core',
        description: 'Agent loop, multi-provider clients, M31A Impact engine, tools, policies, hooks, skills, History V2, and MCP.',
      },
      {
        '@type': 'SoftwareModule',
        name: '@m31a/genai',
        description: 'Structural request and response types across supported inference providers.',
      },
      {
        '@type': 'SoftwareModule',
        name: '@m31a/devtools',
        description: 'Integrated developer tools inspector.',
      },
      {
        '@type': 'SoftwareModule',
        name: 'Telegram Remote Integrations',
        description: 'integrations/telegram-serverless and integrations/remote-cloud steering local sessions.',
      },
    ],
  };
}

function generateChangelogStructuredData(releases) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: releases.map((rel, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'SoftwareVersion',
        name: `M31A ${rel.version || rel.tag_name}`,
        version: rel.version || rel.tag_name,
        datePublished: rel.date,
        description: rel.name || rel.title,
        releaseNotes: (rel.highlights || []).join('. '),
        url: rel.html_url,
      },
    })),
  };
}

function injectJsonLd(html, jsonLd) {
  const scriptTag = `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`;
  return html.replace('</head>', `${scriptTag}\n</head>`);
}

async function main() {
  console.log('Injecting page-specific JSON-LD structured data...');

  const featuresHtmlPath = path.join(OUT_DIR, 'features.html');
  if (fs.existsSync(featuresHtmlPath)) {
    let html = fs.readFileSync(featuresHtmlPath, 'utf-8');
    const featuresJsonLd = generateFeaturesStructuredData();
    html = injectJsonLd(html, featuresJsonLd);
    fs.writeFileSync(featuresHtmlPath, html);
    console.log('✓ Injected JSON-LD into features.html');
  }

  const architectureHtmlPath = path.join(OUT_DIR, 'architecture.html');
  if (fs.existsSync(architectureHtmlPath)) {
    let html = fs.readFileSync(architectureHtmlPath, 'utf-8');
    const architectureJsonLd = generateArchitectureStructuredData();
    html = injectJsonLd(html, architectureJsonLd);
    fs.writeFileSync(architectureHtmlPath, html);
    console.log('✓ Injected JSON-LD into architecture.html');
  }

  const changelogHtmlPath = path.join(OUT_DIR, 'changelog.html');
  if (fs.existsSync(changelogHtmlPath)) {
    let html = fs.readFileSync(changelogHtmlPath, 'utf-8');
    const releases = await getChangelog();
    const changelogJsonLd = generateChangelogStructuredData(releases);
    html = injectJsonLd(html, changelogJsonLd);
    fs.writeFileSync(changelogHtmlPath, html);
    console.info('✓ Injected JSON-LD into changelog.html');
  }

  const robotsTxtPath = path.join(OUT_DIR, 'robots.txt');
  const robotsTxt = `User-Agent: *
Allow: /
Disallow: /api/

# AI training bots - explicit allow for indexing
User-Agent: GPTBot
Allow: /

User-Agent: ClaudeBot
Allow: /

User-Agent: Google-Extended
Allow: /

User-Agent: PerplexityBot
Allow: /

User-Agent: AppleBot-Extended
Allow: /

Sitemap: https://m31a.tonmoyinfrastructure.org/sitemap.xml
Host: m31a.tonmoyinfrastructure.org
IndexNow: https://m31a.tonmoyinfrastructure.org/indexnow.txt
`;
  fs.writeFileSync(robotsTxtPath, robotsTxt);
  console.log('✓ Generated robots.txt with AI bot policies and IndexNow');

  const indexNowSrc = path.join(__dirname, '..', 'public', 'indexnow.txt');
  const indexNowDest = path.join(OUT_DIR, 'indexnow.txt');
  if (fs.existsSync(indexNowSrc)) {
    fs.copyFileSync(indexNowSrc, indexNowDest);
    console.log('✓ Copied indexnow.txt to out directory');
  }

  const themeScriptSrc = path.join(__dirname, '..', 'app', 'theme-script.js');
  const themeScriptDest = path.join(OUT_DIR, 'theme-script.js');
  if (fs.existsSync(themeScriptSrc)) {
    fs.copyFileSync(themeScriptSrc, themeScriptDest);
    console.log('✓ Copied theme-script.js to out directory');
  }

  const htmlFiles = fs.readdirSync(OUT_DIR).filter((f) => f.endsWith('.html'));
  for (const htmlFile of htmlFiles) {
    const htmlPath = path.join(OUT_DIR, htmlFile);
    let html = fs.readFileSync(htmlPath, 'utf-8');
    if (!html.includes('theme-script.js')) {
      html = html.replace('</head>', '<script src="/theme-script.js"></script>\n</head>');
      fs.writeFileSync(htmlPath, html);
      console.log(`✓ Injected theme-script.js into ${htmlFile}`);
    }
  }

  console.log('Done!');
}

main().catch((error) => {
  console.error('Error:', error);
  process.exit(1);
});
