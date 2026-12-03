#!/usr/bin/env node
/**
 * Post-build script to inject page-specific JSON-LD structured data into HTML files.
 * Run after `pnpm build` for static export.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(__dirname, '..', 'out');

const SITE_CONFIG = {
  name: 'M31A',
  fullName: 'M31A Agentic Coding Terminal',
  description: 'M31A is an open-source, MIT-licensed agentic coding terminal built by Eshan Roy and powered by NVIDIA NIM models. It runs on Node.js 20+, with local file and shell tools, workspace trust, four approval modes, sandboxing, MCP servers, skills, and an interactive Ink terminal UI.',
  url: 'https://m31a.tonmoyinfrastructure.org',
  version: '0.2.0',
  author: {
    name: 'Eshan Roy',
    organization: 'Tonmoy Infrastructure & Vision',
    url: 'https://github.com/eshanized',
  },
  links: {
    npm: 'https://www.npmjs.com/package/m31a',
  },
};

function generateFeaturesStructuredData() {
  const features = [
    {
      '@type': 'SoftwareFeature',
      name: 'Codebase Exploration & Editing',
      description: 'Read, search, and change real code with tools the agent proposes and you approve. Content search uses ripgrep through grep_search, files are discovered with glob, and edits land via replace or structured apply_patch.',
      featureList: [
        'list_directory, glob, grep_search, read_file, and read_many_files',
        'write_file, replace, and apply_patch for multi-file changes',
        'run_shell_command plus background process monitoring',
        'Web context with web_search and web_fetch when needed',
      ],
    },
    {
      '@type': 'SoftwareFeature',
      name: 'Session & Context Management',
      description: 'Work across long sessions without losing the plot. Local SQLite-backed session history, checkpoints, rewind, and automatic context compression keep goals and decisions available as a repository changes.',
      featureList: [
        'Checkpoint, resume, and rewind with /chat, /resume, and /rewind',
        'Automatic context compression as conversations grow',
        'Local session search across previous work',
        'Workspace instructions from M31A.md and include directories',
      ],
    },
    {
      '@type': 'SoftwareFeature',
      name: 'Git Worktrees & Sandboxing',
      description: 'Keep experiments away from your working branch and contain tool execution. Worktree mode gives the agent an isolated git worktree; sandbox mode adds macOS Seatbelt or a Docker/Podman container boundary.',
      featureList: [
        'Isolated git worktrees for parallel or risky changes',
        'macOS Seatbelt profiles: permissive, restrictive, and strict',
        'Docker and Podman container sandboxing on macOS and Linux',
        'Proxied networking for sandboxed runs',
      ],
    },
    {
      '@type': 'SoftwareFeature',
      name: 'Approval Modes & Policy',
      description: 'Model output never runs directly. Every tool call passes confirmation, approval-mode, and policy checks before it touches your files, with plan mode available for read-only analysis.',
      featureList: [
        'Four approval modes: default, auto_edit, yolo, and plan',
        'Allow, prompt, and deny policy rules for commands and tools',
        'Workspace trust prompt on first run of a folder',
        'Lifecycle hooks for JSON-in/JSON-out policy automation',
      ],
    },
    {
      '@type': 'SoftwareFeature',
      name: 'Headless & Structured Output',
      description: 'Run the same agent from CI and scripts. Prompt mode executes a single task non-interactively and can emit plain text, structured JSON, or streaming JSON events.',
      featureList: [
        '-p / --prompt for one-shot non-interactive runs',
        '--output-format json for structured results',
        '--output-format stream-json for live event streams',
        'Ideal for automated review, triage, and documentation tasks',
      ],
    },
    {
      '@type': 'SoftwareFeature',
      name: 'MCP Servers & External Tools',
      description: 'Connect Model Context Protocol servers to expose additional tools, resources, and prompts to the agent. MCP tools are prefixed with the server name so their origin is always clear.',
      featureList: [
        'Manage servers with m31a mcp',
        'Discover and read resources from connected servers',
        'Use MCP tools alongside built-in file and shell tools',
        'Configure servers in project or user settings',
      ],
    },
    {
      '@type': 'SoftwareFeature',
      name: 'Skills, Hooks & Extensions',
      description: 'Package repeatable workflows as skills, react to lifecycle events with hooks, and bundle commands, policies, themes, and MCP config into installable extensions.',
      featureList: [
        'SKILL.md with front matter, activated on demand',
        'JSON-in/JSON-out hooks on lifecycle events',
        'Extensions bundle commands, skills, MCP, and policies',
        'Manage everything with m31a skills, hooks, and extensions',
      ],
    },
    {
      '@type': 'SoftwareFeature',
      name: 'Hub, Scheduling & Connectors',
      description: 'Run recurring agent work through a local background hub, schedule future runs, and bridge chat connectors into the same runtime.',
      featureList: [
        'm31a hub manages the local background daemon',
        'm31a schedule creates and lists scheduled runs',
        'm31a connect manages chat connector bridges',
        'ACP mode (--acp) for editor and client integrations',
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
    description: 'How M31A is built: an npm-workspaces TypeScript monorepo with @m31a/cli, @m31a/core, @m31a/genai, @m31a/devtools, and a VS Code companion, driven by NVIDIA NIM.',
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
    dateModified: '2026-11-30',
    articleSection: 'Software Architecture',
    keywords: 'M31A, TypeScript, monorepo, npm workspaces, NVIDIA NIM, agentic coding, Ink TUI',
    about: {
      '@type': 'SoftwareApplication',
      name: 'M31A',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Node.js 20+',
    },
    hasPart: [
      {
        '@type': 'SoftwareModule',
        name: '@m31a/cli',
        description: 'Ink/React terminal UI, yargs command parsing, slash commands, ACP, hub, schedules, and connectors.',
      },
      {
        '@type': 'SoftwareModule',
        name: '@m31a/core',
        description: 'Agent loop, NVIDIA NIM client, prompt construction, tools, policies, hooks, skills, and services.',
      },
      {
        '@type': 'SoftwareModule',
        name: '@m31a/genai',
        description: 'Structural request and response types bridged to NVIDIA NIM.',
      },
      {
        '@type': 'SoftwareModule',
        name: '@m31a/devtools',
        description: 'Integrated developer tools inspector.',
      },
      {
        '@type': 'SoftwareModule',
        name: 'VS Code Companion',
        description: 'Editor integration driving the shared runtime.',
      },
    ],
  };
}

async function fetchChangelogData() {
  try {
    const response = await fetch('https://api.github.com/repos/eshanized/M31A/releases');
    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status}`);
    }
    const releases = await response.json();
    return releases.map((rel) => ({
      version: rel.tag_name.replace('v', ''),
      tag_name: rel.tag_name,
      name: rel.name || rel.tag_name,
      date: rel.published_at.split('T')[0],
      highlights: rel.body ? rel.body.split('\n').filter(l => l.startsWith('- ')).map(l => l.slice(2)) : [],
      html_url: rel.html_url,
      assets: rel.assets || [],
    }));
  } catch (error) {
    console.error('Failed to fetch changelog data:', error.message);
    return [];
  }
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
  // Inject before </head>
  return html.replace('</head>', `${scriptTag}\n</head>`);
}

async function main() {
  console.log('Injecting page-specific JSON-LD structured data...');

  // Features page
  const featuresHtmlPath = path.join(OUT_DIR, 'features.html');
  if (fs.existsSync(featuresHtmlPath)) {
    let html = fs.readFileSync(featuresHtmlPath, 'utf-8');
    const featuresJsonLd = generateFeaturesStructuredData();
    html = injectJsonLd(html, featuresJsonLd);
    fs.writeFileSync(featuresHtmlPath, html);
    console.log('✓ Injected JSON-LD into features.html');
  }

  // Architecture page
  const architectureHtmlPath = path.join(OUT_DIR, 'architecture.html');
  if (fs.existsSync(architectureHtmlPath)) {
    let html = fs.readFileSync(architectureHtmlPath, 'utf-8');
    const architectureJsonLd = generateArchitectureStructuredData();
    html = injectJsonLd(html, architectureJsonLd);
    fs.writeFileSync(architectureHtmlPath, html);
    console.log('✓ Injected JSON-LD into architecture.html');
  }

  // Changelog page - fetch data from GitHub API
  const changelogHtmlPath = path.join(OUT_DIR, 'changelog.html');
  if (fs.existsSync(changelogHtmlPath)) {
    let html = fs.readFileSync(changelogHtmlPath, 'utf-8');
    const releases = await fetchChangelogData();
    const changelogJsonLd = generateChangelogStructuredData(releases);
    html = injectJsonLd(html, changelogJsonLd);
    fs.writeFileSync(changelogHtmlPath, html);
    console.log('✓ Injected JSON-LD into changelog.html');
  }

  // Generate robots.txt with AI bot policies and IndexNow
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

  // Copy indexnow.txt to out directory
  const indexNowSrc = path.join(__dirname, '..', 'public', 'indexnow.txt');
  const indexNowDest = path.join(OUT_DIR, 'indexnow.txt');
  if (fs.existsSync(indexNowSrc)) {
    fs.copyFileSync(indexNowSrc, indexNowDest);
    console.log('✓ Copied indexnow.txt to out directory');
  }

  // Copy theme-script.js to out directory
  const themeScriptSrc = path.join(__dirname, '..', 'app', 'theme-script.js');
  const themeScriptDest = path.join(OUT_DIR, 'theme-script.js');
  if (fs.existsSync(themeScriptSrc)) {
    fs.copyFileSync(themeScriptSrc, themeScriptDest);
    console.log('✓ Copied theme-script.js to out directory');
  }

  // Inject theme-script.js into all HTML files
  const htmlFiles = fs.readdirSync(OUT_DIR).filter(f => f.endsWith('.html'));
  for (const htmlFile of htmlFiles) {
    const htmlPath = path.join(OUT_DIR, htmlFile);
    let html = fs.readFileSync(htmlPath, 'utf-8');
    // Inject theme script before </head> if not already present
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