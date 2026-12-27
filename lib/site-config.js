import { INSTALL_COMMANDS, INSTALL_ENDPOINTS } from './install-config.js';

export const siteConfig = {
  name: 'M31A',
  fullName: 'Mubasshira 31 Autonomous',
  headline: 'Terminal AI coding agent for real repositories',
  subheadline:
    'Understand repositories, delegate to specialist agents, edit with approval modes and sandboxes, and run across 7+ model providers, headless CI, or Telegram.',
  description:
    'M31A (Mubasshira 31 Autonomous) is an open-source, MIT-licensed terminal AI coding agent built by Eshan Roy. It ships via official one-line installers (install.sh, install.ps1, install.cmd), npm, and native OS packages (.msi, .exe, .dmg, .pkg, .deb, .rpm, Arch, Chocolatey), supporting NVIDIA NIM, Groq, OpenRouter, TokenRouter, OrcaRouter, RapidRouter, Cloudflare Workers AI, specialist agents, Git worktrees, native LSP, Chrome Browser Agent, History V2, OpenCode continuation, M31A Impact, sandboxing, MCP, skills, ACP, headless hub/schedule, and Telegram remote control.',
  seoDescription:
    'M31A is an open-source MIT terminal AI coding agent with official cross-platform installers, specialist agents, native LSP, History V2, 7+ providers, sandboxing, headless CI, and Telegram remote control.',
  url: 'https://m31a.tonmoyinfrastructure.org',
  version: '2.7.0',
  installCommand: INSTALL_COMMANDS.npx,
  globalInstallCommand: INSTALL_COMMANDS.npmGlobal,
  installerUrls: INSTALL_ENDPOINTS,
  edition: 'TypeScript · Ink TUI · SEA Native',
  license: 'MIT',
  author: {
    name: 'Eshan Roy',
    organization: 'Tonmoy Infrastructure & Vision',
    url: 'https://github.com/eshanized',
    avatar: 'https://avatars.githubusercontent.com/u/148610067?v=4',
  },
  links: {
    github: 'https://github.com/eshanized/M31A',
    docs: 'https://eshanized.is-a.dev/M31A/',
    npm: 'https://www.npmjs.com/package/m31a',
    releases: 'https://github.com/eshanized/M31A/releases',
    latestRelease: 'https://github.com/eshanized/M31A/releases/latest',
    roadmap: 'https://github.com/eshanized/M31A/blob/master/ROADMAP.md',
    issues: 'https://github.com/eshanized/M31A/issues',
    extensionSubmissionIssue:
      'https://github.com/eshanized/m31a.tonmoyinfrastructure.org/issues/new?template=extension_submission.yml',
    extensionUpdateIssue:
      'https://github.com/eshanized/m31a.tonmoyinfrastructure.org/issues/new?template=extension_update_removal.yml',
    discussions: 'https://github.com/eshanized/M31A/discussions',
    contributing: 'https://github.com/eshanized/M31A/blob/master/CONTRIBUTING.md',
    security: 'https://github.com/eshanized/M31A/blob/master/SECURITY.md',
    nvidiaNim: 'https://build.nvidia.com/',
    impactGuide: 'https://eshanized.is-a.dev/M31A/docs/guides/impact-analysis',
    workspaceGuide: 'https://eshanized.is-a.dev/M31A/docs/guides/engineering-workspace',
    telegramGuide: 'https://eshanized.is-a.dev/M31A/docs/integrations/telegram-remote-assistant',
    acpGuide: 'https://eshanized.is-a.dev/M31A/docs/guides/acp',
    installationGuide: 'https://eshanized.is-a.dev/M31A/docs/getting-started/installation',
  },
  navigation: [
    { name: 'Features', href: '/features' },
    { name: 'Install', href: '/install' },
    { name: 'Architecture', href: '/architecture' },
    { name: 'Blog', href: '/blog' },
    { name: 'Announcements', href: '/announcements' },
    { name: 'Changelog', href: '/changelog' },
    { name: 'Community', href: '/community' },
    { name: 'Docs', href: 'https://eshanized.is-a.dev/M31A/', isExternal: true },
  ],
};
