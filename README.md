# M31A Official Website

Official website and product showcase for **M31A** (**Mubasshira 31 Autonomous**, `https://m31a.tonmoyinfrastructure.org`), the open-source agentic coding terminal built by Eshan Roy and powered by NVIDIA NIM. The site presents the current upstream product: a TypeScript CLI (`m31a`) with an Ink terminal UI, headless JSON output, workspace trust, approval modes, sandboxing, MCP, skills, hooks, extensions, ACP, and a local background hub.

Content is aligned to the authoritative upstream sources:

- [M31A README](https://github.com/eshanized/M31A/blob/master/README.md)
- [M31A architecture & package layout](https://github.com/eshanized/M31A/blob/master/M31A.md)
- [Official documentation](https://eshanized.is-a.dev/M31A/)
- [Latest GitHub release](https://github.com/eshanized/M31A/releases/latest) (v2.7.0, released December 26, 2026)

---

## Technical Stack & Constraints

- **Framework**: Next.js 16 (App Router)
- **Library**: React 19
- **Typography**: JetBrains Mono is the single typeface for the whole site — display headings, interface text, and code all set in the same mono family; loaded through `next/font` and self-hosted at build time
- **Language**: **Pure JavaScript (ESM)** — *no TypeScript in the website repository*
- **Product Alignment**: M31A v2.7.0 (npm package `m31a`, Node.js >= 22, npm workspaces)
- **Directory Structure**: Root-level App Router (`app/`, `components/`, `lib/`, `styles/`, `tests/`) — *no `src/` directory*
- **Theme**: Dark and light modes with anti-FOUC script, system preference sync, and localStorage persistence
- **Styling**: Tailwind CSS 3.4 with custom design tokens
- **Motion & Graphics**: Browser-native Canvas particle field, drawn dependency-graph hero, cursor sheet light, and scroll reveals — all with reduced-motion support
- **SEO**: Per-route canonical URLs, Open Graph/Twitter metadata, generated OG/Twitter images, JSON-LD structured data, sitemap and robots rules
- **Download metrics**: Hero shows live npm weekly, monthly, and available lifetime download totals. npm's public API retains at most 18 months of history, so older packages are labeled with the supported 18-month window. Chocolatey exposes a cumulative total through its public download badge; weekly/monthly Chocolatey counts remain unavailable rather than being estimated.
- **Official Installers**: Hosted directly at `/install.sh`, `/install.ps1`, and `/install.cmd` with a dedicated `/install` page and build-time validation via `scripts/verify-installers.mjs`
- **Documentation**: `/docs` redirects to the official VitePress documentation site
- **Testing**: Vitest + Testing Library for unit/integration, Playwright for end-to-end
- **Package Manager**: `pnpm` 12

---

## Design System

Typography is a single family by design:

- **JetBrains Mono** — wordmark, headings, navigation, buttons, reading text, commands, and code. One drawn mono voice across the whole sheet.

The semantic Tailwind families (`font-display`, `font-sans`, and `font-mono`) all resolve to JetBrains Mono, so components keep their roles without selecting font families ad hoc.

The visual design is built on the **Everblush** palette ([github.com/everblush](https://github.com/everblush)): soft charcoal-teal surfaces with vivid syntax accents used sparingly, where colour carries meaning.

- Dark theme is native Everblush (`#141b1e` background, `#232a2d` lighter surface, `#dadada` foreground); light is a daylight adaptation on warm paper with deepened derivatives for text contrast. Signal red `#e57474` is the primary ink; green `#8ccf7e`, yellow `#e5c76b`, blue `#67b0e8`, magenta `#c47fd5`, and cyan `#6cbfbf` appear in the dependency graph, markers, and highlights; the M31A mark is set in the same red family
- Signature details: the Everblush tri-dot motif, a floating pill navigation bar, pill buttons, soft dot-grid ambience, and stacked section headers with numbered index pills
- A cursor-following sheet light, a dependency graph that draws itself around the live terminal demo in the hero (paths draw in with Everblush depth colours, then ink flows along them), floating callout chips, animated counters, a provider marquee, and the red scroll-progress line
- Custom HTML5 Canvas particle-field animation that adapts to dark and light themes
- Interactive terminal demonstrations showing real M31A CLI workflows: interactive sessions, headless JSON, and worktree/sandbox isolation
- A captured screenshot of the real Ink terminal UI (`public/images/m31a-tui-preview.png`)
- Theme toggle supporting instant light/dark switching and system preference synchronization; every animation is disabled under `prefers-reduced-motion`

---

## Directory Architecture

```text
.
├── app/                              # Next.js App Router routes
│   ├── layout.jsx                    # Root layout with fonts, metadata, anti-FOUC script
│   ├── page.jsx                      # Homepage sections
│   ├── not-found.jsx                 # Custom 404 error page
│   ├── opengraph-image.jsx           # Generated Open Graph image
│   ├── twitter-image.jsx             # Generated X/Twitter card image
│   ├── sitemap.js                    # Dynamic XML sitemap generator
│   ├── robots.js                     # Production robots.txt generator
│   ├── features/page.jsx             # Product features deep-dive
│   ├── architecture/page.jsx         # Monorepo topology & runtime layers
│   ├── about/page.jsx                # Detailed product overview
│   ├── blog/page.jsx                 # Markdown-powered engineering journal
│   ├── blog/[slug]/page.jsx           # Static article pages
│   ├── feed.xml/route.js             # RSS feed generated from published posts
│   ├── announcements/page.jsx        # Announcements hub
│   ├── changelog/page.jsx            # Releases fetched from GitHub
│   └── community/page.jsx            # Open source governance & contribution hub
│
├── announcements.json                # Announcements data (mirrored in content/)
├── content/blog/                    # Markdown articles (one file per post)
├── public/blog/                     # Local cover images and article media
├── BLOGGING.md                       # Blog authoring and editorial workflow
│
├── components/
│   ├── ui/                           # Button, Badge, Card, Container, Section, ThemeToggle, CodeBlock
│   ├── navigation/                   # Navbar, MobileNav, Dropdown
│   ├── hero/                         # HeroSection, HeroWorkflowVisual, QuickInstallPill
│   ├── sections/                     # Homepage narrative sections
│   ├── demonstrations/               # AgentWorkflow, SecurityArchitecture
│   ├── announcements/                # AnnouncementsList
│   ├── blog/                         # Blog index and article presentation
│   └── footer/                       # Multi-column footer
│
├── lib/
│   ├── site-config.js                # Authoritative metadata, navigation and URLs
│   ├── seo.js                        # Per-route metadata + JSON-LD structured data
│   ├── github.js                     # GitHub API client with caching & fallbacks
│   └── npm.js                        # npm download stats with honest fallback
│
├── public/                           # Static assets (brand, favicon, docs redirect, TUI screenshot)
├── styles/                           # Tailwind layers and design tokens
├── tests/                            # Vitest unit/integration and Playwright E2E suites
├── eslint.config.mjs                 # Flat ESLint configuration
├── jsconfig.json                     # Path aliases (@/* -> ./*)
├── next.config.mjs                   # Security headers, /docs redirect, image patterns
├── package.json                      # Scripts and dependencies
├── playwright.config.mjs             # Playwright configuration
├── tailwind.config.mjs               # Tailwind design tokens
└── vitest.config.mjs                 # Vitest test configuration
```

---

## Prerequisites

- **Node.js**: v22+ (matches upstream M31A `>=22.0.0`)
- **Package Manager**: `pnpm` v12 (`pnpm -v`)

---

## Installation & Setup

1. **Clone the website repository**:
   ```bash
   git clone https://github.com/eshanized/m31a.tonmoyinfrastructure.org.git
   cd m31a.tonmoyinfrastructure.org
   ```
2. **Install dependencies**:
   ```bash
   pnpm install
   ```
3. **Run the local development server**:
   ```bash
   pnpm dev
   ```
   Open `http://localhost:3000` in your browser.

---

## Publishing the engineering journal

The journal is file-backed. Add one Markdown file per article under `content/blog/`; its filename becomes the URL slug. A build generates the article route, metadata, sitemap entry, and RSS item. No CMS, database, or runtime API is required.

Example:

~~~yaml
---
title: "A clear article title"
description: "A concise summary for the article listing and search results."
date: "2026-12-05"
author: "Eshan Roy"
category: "Engineering"
tags:
  - M31A
  - Engineering
featured: false
draft: false
updated: "2026-12-05"
---
~~~

Required frontmatter fields are `title`, `description`, `date` (YYYY-MM-DD), and `author`. Set `draft: true` to keep an article out of public pages, static generation, the sitemap, and RSS. The renderer supports headings, paragraphs, emphasis, inline and fenced code, links, images, blockquotes, ordered and unordered lists, task markers, horizontal rules, and pipe tables. Raw HTML is escaped; unsafe link and image schemes are rejected.

Read [BLOGGING.md](./BLOGGING.md) for the publishing checklist and editorial standards.

## Official Installer Endpoints

This website hosts M31A's official cross-platform installation scripts directly at the root origin:

- `https://m31a.tonmoyinfrastructure.org/install.sh` — Linux, macOS, and WSL (`curl -fsSL https://m31a.tonmoyinfrastructure.org/install.sh | bash`)
- `https://m31a.tonmoyinfrastructure.org/install.ps1` — Windows PowerShell (`irm https://m31a.tonmoyinfrastructure.org/install.ps1 | iex`)
- `https://m31a.tonmoyinfrastructure.org/install.cmd` — Windows Command Prompt bootstrapper (`curl -fsSL https://m31a.tonmoyinfrastructure.org/install.cmd -o install.cmd && install.cmd && del install.cmd`)

The scripts live in `public/` and are validated before every build by `pnpm run verify:installers` (`scripts/verify-installers.mjs`). The dedicated installation page is at `/install`, and shared installation metadata lives in `lib/install-config.js`.

## Testing & Quality Assurance

### Unit & Integration Tests (Vitest)
```bash
pnpm test
```
Covers site configuration and metadata contracts, theme toggle behavior, interactive tabs and foldables, GitHub API fallbacks, and UI primitives.

### End-to-End Tests (Playwright)
```bash
pnpm test:e2e
```
Covers homepage interactions, navigation, route status codes, `/docs` redirect, and viewport/responsive checks.

### Linting
```bash
pnpm lint
```

### Production Build
```bash
pnpm build
pnpm start
```

---

## Keeping Content Accurate

Product facts on this site come from upstream M31A, not from local guesswork. When the product changes:

1. Update `lib/site-config.js` for the current upstream version, install command, and canonical links.
2. Update `lib/github.js` fallback release/changelog data to match current GitHub Releases.
3. Refresh `announcements.json` (and its copy in `content/`).
4. Update section copy and terminal demonstrations to use real CLI commands from the upstream README and docs.
5. Update the engineering journal when a release needs a deeper explanation; keep shipped capabilities separate from roadmap plans.
6. Update assertions in `tests/` when visible content changes.

---

## License

This project is licensed under the MIT License.
