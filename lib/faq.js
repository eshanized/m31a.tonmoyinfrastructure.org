export const faqs = [
  {
    question: 'What is M31A?',
    answer:
      'M31A (Mubasshira 31 Autonomous) is an open-source, MIT-licensed terminal AI coding agent. It explores codebases, traces static dependency impact before editing, applies reviewed patches through approved tools, and runs in your terminal, headless in CI, or remotely from Telegram.',
  },
  {
    question: 'How do I install M31A?',
    answer:
      'Use the official cross-platform installers hosted at m31a.tonmoyinfrastructure.org/install (install.sh for Linux/macOS/WSL, install.ps1 for PowerShell, install.cmd for Windows CMD), run npx m31a or npm install --global m31a (Node.js 22 or newer), install on Windows with choco install m31a or .msi/.exe/.zip, or download standalone .dmg, .pkg, .deb, .rpm, Arch .pkg.tar.zst, and .tar.gz builds with SHA256SUMS.txt from GitHub Releases.',
  },
  {
    question: 'Which AI providers does M31A support?',
    answer:
      'NVIDIA NIM is the default, and M31A also supports Groq, OpenRouter (including live daily quota and RPM tracking), TokenRouter, OrcaRouter, Cloudflare Workers AI, and custom OpenAI-compatible endpoints. Embeddings can also be configured independently from chat generation.',
  },
  {
    question: 'What is M31A Impact?',
    answer:
      'M31A Impact builds a local dependency graph across TypeScript/JavaScript ASTs, JSON manifests, and Python modules. Run /impact for deterministic analysis paired with AI-assisted investigation (or --json for raw output), inspect dependency paths, and map LCOV line hits without confusing unmeasured targets with 0% coverage.',
  },
  {
    question: 'Can I control M31A from Telegram or CI?',
    answer:
      'Yes. m31a remote pairs a private Telegram chat with your local gateway so tasks, status, and tool-approval buttons work from your phone while code and API keys stay local. For CI, m31a --prompt supports text, json, and stream-json output, and m31a --acp exposes Agent Client Protocol over stdio.',
  },
  {
    question: 'How does M31A keep edits safe?',
    answer:
      'Workspace trust, four approval modes (default, auto_edit, plan, yolo), TOML/JSON policy rules, explicit clarification handoffs (NEEDS_CLARIFICATION), and sandboxing (Docker, Podman, macOS Seatbelt, and fail-closed Windows AppContainer) constrain execution. History V2 checkpoints and OpenCode session continuation keep work recoverable.',
  },
];
