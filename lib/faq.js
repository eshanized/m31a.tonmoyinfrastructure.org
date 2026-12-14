export const faqs = [
  {
    question: 'What is M31A?',
    answer:
      'M31A (Mubasshira 31 Autonomous) is an open-source, MIT-licensed terminal AI coding agent. It explores codebases, traces static dependency impact before editing, applies reviewed patches through approved tools, and runs in your terminal, headless in CI, or remotely from Telegram.',
  },
  {
    question: 'How do I install M31A?',
    answer:
      'Run it instantly with npx m31a, install it globally with npm install -g m31a (Node.js 20 or later), or download the OS-native installers and standalone binaries for Linux, macOS, and Windows from the GitHub releases page. No Node.js runtime is required for the native packages.',
  },
  {
    question: 'Which AI providers does M31A support?',
    answer:
      'M31A works with NVIDIA NIM, Groq, OpenRouter, and TokenRouter, plus custom OpenAI-compatible endpoints. You configure keys locally and switch models inside a session with /model without restarting.',
  },
  {
    question: 'What is M31A Impact?',
    answer:
      'M31A Impact is a static dependency analysis engine. Before editing, it indexes TypeScript ASTs, JSON manifests, and Python modules into a checksum-verified graph, then traces direct and transitive callers, estimates blast radius and risk, and maps LCOV coverage onto affected files.',
  },
  {
    question: 'Is M31A free and open source?',
    answer:
      'Yes. M31A is open source under the MIT license, built by Eshan Roy at Tonmoy Infrastructure & Vision. The website lists no telemetry: your code, keys, and sessions stay on your machine unless you connect a provider or remote yourself.',
  },
  {
    question: 'Can I control M31A from Telegram or CI?',
    answer:
      'Yes. Telegram Remote Assistant pairs your phone with the local agent over a loopback gateway so you can start, approve, inspect, and cancel tasks without exposing ports. For CI, the headless mode (-p) emits structured JSON or stream-json events your pipeline can consume.',
  },
  {
    question: 'How does M31A keep edits safe?',
    answer:
      'Workspace trust, four approval modes (plan, default, auto_edit, yolo), policy rules, lifecycle hooks, and optional Seatbelt or container sandboxing gate every tool call. History V2 checkpoints record verified states locally so you can resume, branch, or rewind sessions.',
  },
];
