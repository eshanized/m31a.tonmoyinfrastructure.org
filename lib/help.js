export const HELP_ARTICLES = [
  {
    slug: 'what-does-m31a-cost',
    question: 'What does M31A cost, and which model pricing applies?',
    seoTitle: 'What Does M31A Cost?',
    description:
      'M31A is distributed free under the MIT License ($0). Learn what is free, what requires a model provider API key, and how quotas work.',
    category: 'Pricing & Licensing',
    date: '2026-12-14',
    updated: '2026-12-14',
    directAnswer:
      'M31A itself costs $0. We distribute M31A as free, open-source software under the MIT License across npm and GitHub Releases, with no paid seats or subscription tiers. To run AI turns, you bring an API key for NVIDIA NIM, Groq, OpenRouter, TokenRouter, OrcaRouter, Cloudflare Workers AI, or a compatible endpoint.',
    relatedPage: {
      href: '/getting-started',
      label: 'Download M31A and configure a provider',
    },
    sections: [
      {
        heading: 'What is included at $0',
        body: [
          'Every M31A package—including npx m31a, npm global installs, Windows .msi and .exe installers, Chocolatey (choco install m31a), macOS .dmg/.pkg builds, Linux .deb/.rpm/Arch packages, and the @m31a/core source—is distributed under the MIT License without license fees or telemetry.',
        ],
      },
      {
        heading: 'How model provider costs work',
        body: [
          'M31A separates the agent runtime from inference providers. Any API usage is billed or rate-limited directly by the provider you configure (NVIDIA NIM, Groq, OpenRouter, TokenRouter, OrcaRouter, Cloudflare Workers AI, or your own OpenAI-compatible server).',
          'When OpenRouter is active, the M31A sidebar displays your API key daily free-model quota and locally observed requests per minute so limits stay visible while you work.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do I have to pay M31A a monthly fee?',
        a: 'No. We distribute M31A free under the MIT License with zero subscription fees.',
      },
      {
        q: 'Can I use a local or self-hosted OpenAI-compatible model?',
        a: 'Yes. Configure M31A_PROVIDER_API_KEY, M31A_PROVIDER_BASE_URL, and M31A_PROVIDER_MODEL (or settings.json) to point M31A at your own endpoint.',
      },
    ],
  },
  {
    slug: 'how-to-choose-installation-method',
    question: 'How do you choose the right M31A installation method?',
    seoTitle: 'Choose Your M31A Install Method',
    description:
      'Compare npx m31a, npm global install, Windows MSI/Chocolatey, macOS DMG/PKG, Linux DEB/RPM/Arch, and source builds to pick the right setup.',
    category: 'Installation',
    date: '2026-12-14',
    updated: '2026-12-14',
    directAnswer:
      'Use the official installer scripts at /install (install.sh, install.ps1, install.cmd) for a SHA-256-verified, user-owned binary without needing Node.js. Choose npx m31a if Node.js 22 or newer is already installed and you want to try M31A immediately without modifying your system. Native OS packages (.msi, Chocolatey, .dmg, .pkg, .deb, .rpm, or Arch .pkg.tar.zst) are also available.',
    relatedPage: {
      href: '/install',
      label: 'Open the official M31A installer guide',
    },
    sections: [
      {
        heading: 'When to use npx or npm',
        body: [
          'If your workstation or CI runner already runs Node.js 22.0.0 or newer, npx m31a runs the CLI immediately and npm install --global m31a keeps the m31a command on your PATH.',
        ],
      },
      {
        heading: 'When to use OS-native packages',
        body: [
          'On Windows x64, use choco install m31a or the per-machine .msi installer to register PATH and Add/Remove Programs automatically, or run the portable .exe/.zip.',
          'On macOS (Apple Silicon and Intel), use .dmg or .pkg. On Linux (x86_64 and ARM64 with glibc >= 2.28), pick .deb, .rpm, Arch .pkg.tar.zst, or .tar.gz. Alpine/musl is not supported for native release binaries.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do native release binaries require Node.js?',
        a: 'No. Standalone release binaries bundle Node.js SEA, ripgrep, Lightpanda WebFetch support, and the Cascadia Mono NF terminal font.',
      },
      {
        q: 'How do I verify downloaded binaries?',
        a: 'Every tagged GitHub Release ships a SHA256SUMS.txt file alongside the installers so you can verify checksums locally before running.',
      },
    ],
  },
  {
    slug: 'how-long-does-m31a-setup-take',
    question: 'How long does it take to install and run M31A?',
    seoTitle: 'How Long Does M31A Setup Take?',
    description:
      'See what steps happen from downloading M31A and exporting an API key to running workspace trust and /impact analysis in your repository.',
    category: 'Onboarding',
    date: '2026-12-14',
    updated: '2026-12-14',
    directAnswer:
      'Installing and launching M31A takes only a few commands once you have an API key. Running npx m31a or installing a native package, exporting a provider key such as NVIDIA_API_KEY, and confirming workspace trust opens the interactive terminal UI in your repository immediately, with /impact indexing files locally on demand.',
    relatedPage: {
      href: '/use-cases',
      label: 'Explore real M31A engineering workflows',
    },
    sections: [
      {
        heading: 'Step-by-step first session',
        body: [
          '1. Install or run M31A using npx m31a or your OS-native installer. 2. Export an API key (for example export NVIDIA_API_KEY="nvapi-...") or configure credentials inside the TUI using /auth. 3. Run m31a inside your project folder and confirm the workspace trust prompt.',
        ],
      },
      {
        heading: 'Optional Engineering Workspace and Remote setup',
        body: [
          'If you want structured charters, ADRs, tasks, and validation fingerprints in .m31a/.space/, run m31a space init --depth standard. For phone approvals, run m31a remote setup to pair Telegram with your local gateway.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does M31A modify files as soon as it starts?',
        a: 'No. In default approval mode it asks before running tools or applying edits, and plan mode keeps the repository read-only.',
      },
      {
        q: 'Can I skip interactive setup in CI?',
        a: 'Yes. Pass --prompt "..." with --output-format json or stream-json and configure environment variables and approval policies explicitly.',
      },
    ],
  },
  {
    slug: 'what-is-included-in-m31a',
    question: 'What is included when we distribute M31A?',
    seoTitle: 'What Is Included in M31A?',
    description:
      'Review every component shipped in M31A: Ink TUI, M31A Impact, Engineering Workspace, 7 model providers, native LSP, History V2, and sandboxes.',
    category: 'Product Scope',
    date: '2026-12-14',
    updated: '2026-12-14',
    directAnswer:
      'Every M31A release includes the Ink terminal UI, headless CLI (-p), ACP stdio server (--acp), M31A Impact static dependency engine, Engineering Workspace (.m31a/.space/), History V2 checkpoints with OpenCode import, native LSP client, MCP/Skills/Hooks/Extensions support, Telegram Remote Assistant, and OS sandboxing.',
    relatedPage: {
      href: '/features',
      label: 'Inspect all 9 M31A subsystems',
    },
    sections: [
      {
        heading: 'Core agent and code intelligence',
        body: [
          '@m31a/core drives file exploration (ripgrep, glob, read_file), patch-based edits (replace, apply_patch), M31A Impact (/impact), ClarificationHandoffRegistry (NEEDS_CLARIFICATION), and branch-aware SQLite History V2 sessions.',
        ],
      },
      {
        heading: 'Bundled runtime assets and automation',
        body: [
          'Release builds bundle Cascadia Mono NF so terminal glyphs render cleanly, while SEA and OS-native builds include pinned Lightpanda support for web_fetch. Background automation includes m31a hub, m31a schedule, and m31a remote.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Are Chrome Browser Agent and voice dictation enabled by default?',
        a: 'No. Both Chrome Browser Agent and local whisper.cpp voice mode are experimental and require explicit opt-in configuration.',
      },
      {
        q: 'Is telemetry bundled in M31A?',
        a: 'M31A runs locally on your workstation and stores credentials in your OS keychain where supported; review SECURITY.md and configuration docs before enabling optional diagnostic logs.',
      },
    ],
  },
  {
    slug: 'which-platforms-and-languages-does-m31a-support',
    question: 'Which operating systems, providers, and languages does M31A support?',
    seoTitle: 'M31A Supported OS & Languages',
    description:
      'Check supported platforms (Windows x64, macOS, Linux x86_64/ARM64), 7 model providers, and TypeScript, JavaScript, JSON, Python, and LSP coverage.',
    category: 'Compatibility',
    date: '2026-12-14',
    updated: '2026-12-14',
    directAnswer:
      'M31A supports Windows x64, macOS (Apple Silicon and Intel), and Linux (x86_64 and ARM64 with glibc 2.28+). It connects to NVIDIA NIM, Groq, OpenRouter, TokenRouter, OrcaRouter, Cloudflare Workers AI, and custom OpenAI-compatible APIs, while working across any repository and installed Language Server Protocol tools.',
    relatedPage: {
      href: '/integrations',
      label: 'View all providers and protocol integrations',
    },
    sections: [
      {
        heading: 'Operating systems and runtimes',
        body: [
          'npm, npx, and source builds require Node.js 22.0.0 or newer. Native release binaries bundle Node.js on Windows x64 (.msi, .exe, .zip), macOS arm64/x64 (.dmg, .pkg, .tar.gz), and Linux x64/arm64 (.deb, .rpm, .pkg.tar.zst, .tar.gz).',
        ],
      },
      {
        heading: 'Language analysis scope',
        body: [
          'M31A Impact static analyzers currently cover TypeScript/JavaScript ASTs, JSON project manifests, and Python lexical extraction, plus LCOV coverage reports. For any other language, M31A connects to installed language servers through its native LSP client.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does M31A support Alpine Linux (musl)?',
        a: 'Native Linux release binaries require glibc 2.28 or newer; Alpine/musl is not supported for the native binary artifacts.',
      },
      {
        q: 'Can chat and embeddings use different providers?',
        a: 'Yes. Set model.embeddingProvider, model.embeddingModel, and model.embeddingBaseUrl (or M31A_EMBEDDING_*) independently from chat.',
      },
    ],
  },
  {
    slug: 'how-does-m31a-compare-to-other-coding-agents',
    question: 'How does M31A compare to cloud IDEs and other terminal coding agents?',
    seoTitle: 'How M31A Compares to Other Agents',
    description:
      'Understand how M31A differs from hosted cloud coding IDEs: local execution, deterministic /impact graphs, Engineering Workspace, and fail-closed sandboxes.',
    category: 'Comparison',
    date: '2026-12-14',
    updated: '2026-12-14',
    directAnswer:
      'Unlike cloud-hosted coding IDEs that move your repository onto remote servers, M31A runs directly on your workstation with local API keys, deterministic /impact dependency analysis before edits, a repository-backed Engineering Workspace (.m31a/.space/), fail-closed OS sandboxing, and optional Telegram remote approval without opening inbound ports.',
    relatedPage: {
      href: '/security',
      label: 'Review M31A security and isolation architecture',
    },
    sections: [
      {
        heading: 'Deterministic evidence alongside AI',
        body: [
          'M31A does not treat a model claim as verification. /impact runs a deterministic dependency graph first, LCOV mapping keeps unmeasured targets distinct from 0%, and NEEDS_CLARIFICATION stops blocked subagents instead of guessing.',
        ],
      },
      {
        heading: 'Provider neutrality and session portability',
        body: [
          'Instead of locking you into one vendor, M31A routes across 6 built-in providers and custom OpenAI-compatible endpoints, exposes ACP (--acp) for editors, and can import supported OpenCode sessions via /opencode.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does M31A replace Git or my code editor?',
        a: 'No. It works alongside Git (including --worktree isolation), your editor (including ACP stdio mode), and your existing test and lint commands.',
      },
      {
        q: 'What if I need to step away during a long run?',
        a: 'Pair Telegram with m31a remote to monitor ACP progress and approve or deny tool calls remotely while code and keys remain on your machine.',
      },
    ],
  },
];

export function getHelpArticles() {
  return HELP_ARTICLES;
}

export function getHelpArticleBySlug(slug) {
  return HELP_ARTICLES.find((article) => article.slug === slug) || null;
}
