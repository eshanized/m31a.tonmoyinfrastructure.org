# M31A Official Website

Official website and product showcase for **M31A** (`https://m31a.tonmoyinfrastructure.org`), the open-source agentic coding terminal built by Eshan Roy and powered by NVIDIA NIM. The site presents the current upstream product: a TypeScript CLI (`m31a`) with an Ink terminal UI, headless JSON output, workspace trust, approval modes, sandboxing, MCP, skills, hooks, extensions, ACP, and a local background hub.

Content is aligned to the authoritative upstream sources:

- [M31A README](https://github.com/eshanized/M31A/blob/master/README.md)
- [M31A architecture & package layout](https://github.com/eshanized/M31A/blob/master/M31A.md)
- [Official documentation](https://eshanized.is-a.dev/M31A/)
- [Latest GitHub release](https://github.com/eshanized/M31A/releases/latest) (v0.2.0 at time of writing)

---

## Technical Stack & Constraints

- **Framework**: Next.js 16 (App Router)
- **Library**: React 19
- **Typography**: Google Font **Fira Code** across the entire website (UI, headings and terminal/code blocks)
- **Language**: **Pure JavaScript (ESM)** — *no TypeScript in the website repository*
- **Product Alignment**: M31A v0.2.0 (npm package `m31a`, Node.js >= 20, npm workspaces)
- **Directory Structure**: Root-level App Router (`app/`, `components/`, `lib/`, `styles/`, `tests/`) — *no `src/` directory*
- **Theme**: Dark and light modes with anti-FOUC script, system preference sync, and localStorage persistence
- **Styling**: Tailwind CSS 3.4 with custom design tokens
- **Motion & Graphics**: Browser-native Canvas particle field with reduced-motion support
- **SEO**: Per-route canonical URLs, Open Graph/Twitter metadata, generated OG/Twitter images, JSON-LD structured data, sitemap and robots rules
- **Download count**: Hero fetches last-month npm downloads live; shows an honest "stats pending" state until npm reports data for the newly published package
- **Documentation**: `/docs` redirects to the official VitePress documentation site
- **Testing**: Vitest + Testing Library for unit/integration, Playwright for end-to-end
- **Package Manager**: `pnpm` 12

---

## Design System

The visual design uses a restrained industrial palette with a deep, high-contrast dark theme:

- Custom HTML5 Canvas particle-field animation that adapts to dark and light themes
- Pill-shaped action controls and rounded cards
- Interactive terminal demonstrations showing real M31A CLI workflows: interactive sessions, headless JSON, and worktree/sandbox isolation
- A captured screenshot of the real Ink terminal UI (`public/images/m31a-tui-preview.png`)
- Theme toggle supporting instant light/dark switching and system preference synchronization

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
│   ├── announcements/page.jsx        # Announcements hub
│   ├── changelog/page.jsx            # Releases fetched from GitHub
│   └── community/page.jsx            # Open source governance & contribution hub
│
├── announcements.json                # Announcements data (mirrored in content/)
│
├── components/
│   ├── ui/                           # Button, Badge, Card, Container, Section, ThemeToggle, CodeBlock
│   ├── navigation/                   # Navbar, MobileNav, Dropdown
│   ├── hero/                         # HeroSection, ParticleField, HeroDemonstration, QuickInstallPill
│   ├── sections/                     # Homepage narrative sections
│   ├── demonstrations/               # AgentWorkflow, SecurityArchitecture
│   ├── announcements/                # AnnouncementsList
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

- **Node.js**: v20+ (v26.13 tested)
- **Package Manager**: `pnpm` v12 (`pnpm -v`)

---

## Installation & Setup

1. **Clone the website repository**:
   ```bash
   git clone https://github.com/eshanized/M31A.git
   cd M31A/website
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

1. Update `lib/site-config.js` for version, install command, and canonical links.
2. Update `lib/github.js` fallback release/changelog data to match current GitHub Releases.
3. Refresh `announcements.json` (and its copy in `content/`).
4. Update section copy and terminal demonstrations to use real CLI commands from the upstream README and docs.
5. Update assertions in `tests/` when visible content changes.

---

## License

This project is licensed under the MIT License.
