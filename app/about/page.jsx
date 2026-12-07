import Link from 'next/link';
import { ArrowRight, ArrowUpRight, CheckCircle2, Code2, GitBranch, ShieldCheck, Workflow } from 'lucide-react';
import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import { siteConfig } from '@/lib/site-config';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'About M31A and the Story Behind Its Name',
  description: 'About M31A, an open-source terminal coding agent, including its architecture, current capabilities, and the personal story behind the M31A name.',
  path: '/about',
});

const capabilities = [
  {
    icon: Code2,
    title: 'Codebase-aware work',
    description: 'Explore repositories, search source files, inspect context, apply patch-based edits, and run shell commands through the same agent runtime.',
  },
  {
    icon: GitBranch,
    title: 'Local code intelligence',
    description: 'M31A Impact builds an incremental dependency graph and helps explain which files, symbols, and relationships may be affected by a proposed change.',
  },
  {
    icon: ShieldCheck,
    title: 'Explicit execution controls',
    description: 'Workspace trust, approval modes, policies, credential handling, and sandbox options keep tool execution visible and bounded.',
  },
  {
    icon: Workflow,
    title: 'Composable workflows',
    description: 'MCP, Agent Skills, lifecycle hooks, extensions, ACP, agent teams, and headless output connect M31A to wider engineering workflows.',
  },
];

export default function AboutPage() {
  return (
    <div className="w-full bg-background">
      <section className="py-14 md:py-20 border-b border-border">
        <Container size="default">
          <div className="max-w-4xl">
            <div className="flex flex-wrap gap-2 mb-5">
              <Badge variant="accent">Open source · MIT</Badge>
              <Badge variant="default">Current release: v{siteConfig.version}</Badge>
              <Badge variant="default">Node.js 20+</Badge>
            </div>
            <p className="blog-eyebrow">About the project</p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-foreground text-balance">
              An engineering agent that works where developers already work.
            </h1>
            <p className="mt-6 text-base md:text-lg text-foreground-muted leading-relaxed max-w-3xl">
              M31A is an open-source, terminal-first AI coding agent and local code-intelligence CLI. It brings model-driven reasoning, repository tools, dependency analysis, and controlled execution into a workflow that developers can inspect, configure, and run from their own environment.
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-md">
                Explore the source <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <Link href="/blog" className="btn btn-outline btn-md">
                Read engineering notes <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-10 md:py-14 border-b border-border">
        <Container size="default">
          <div className="max-w-3xl border-l-2 border-accent pl-6 md:pl-8">
            <p className="blog-eyebrow">A personal note about the name</p>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground">
              There is a story behind M31A.
            </h2>
            <p className="mt-4 text-sm md:text-base text-foreground-muted leading-relaxed">
              For me, the name has a personal origin: the M comes from Mubasshira's first name, and 31 points to December 31—her birthday. It is a small part of the project's history, but an important one to me.
            </p>
            <Link href="/blog/story-behind-m31a" className="blog-read-link mt-5">
              Read the story behind the M31A name <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      <section className="py-14 md:py-20">
        <Container size="default">
          <div className="max-w-3xl mb-10">
            <p className="blog-eyebrow">The problem we work on</p>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground">Generating code is only one part of software engineering.</h2>
            <p className="mt-4 text-sm md:text-base text-foreground-muted leading-relaxed">
              A useful coding agent has to understand the repository it is changing, use tools in a predictable way, preserve the developer's ability to intervene, and leave enough evidence for someone to review the result. M31A is built around that broader problem rather than treating a successful text response as proof that a task is complete.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {capabilities.map(({ icon: Icon, title, description }) => (
              <div key={title} className="card p-6 md:p-7">
                <div className="w-10 h-10 rounded-lg bg-surface-muted border border-border flex items-center justify-center mb-5">
                  <Icon className="w-5 h-5 text-accent" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-medium text-foreground">{title}</h3>
                <p className="mt-2 text-sm text-foreground-muted leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-14 md:py-20 bg-background-soft border-y border-border">
        <Container size="default">
          <div className="max-w-3xl">
            <p className="blog-eyebrow">How it is built</p>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground">One runtime, several ways to use it.</h2>
            <p className="mt-4 text-sm md:text-base text-foreground-muted leading-relaxed">
              The published product is a TypeScript monorepo organized as npm workspaces. The <code>@m31a/cli</code> package owns the command-line interface and React/Ink terminal experience. <code>@m31a/core</code> contains the agent runtime, model clients, context assembly, built-in tools, policy checks, persistence, Impact analysis, and execution services. <code>@m31a/genai</code> provides shared model request and response structures, while <code>@m31a/devtools</code> and <code>@m31a/test-utils</code> support development and verification.
            </p>
            <p className="mt-4 text-sm md:text-base text-foreground-muted leading-relaxed">
              M31A is distributed as the <code>m31a</code> command through npm and can also be used through standalone release builds. Node.js 20 or newer is the runtime requirement. The interactive terminal is the primary user experience, but the same agent can run headlessly and expose structured text, JSON, or streaming JSON output for scripts and CI jobs. ACP provides a protocol boundary for compatible clients; it is not a claim that a particular editor extension is currently shipped.
            </p>
            <Link href="/architecture" className="blog-read-link mt-6">
              Explore the architecture <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      <section className="py-14 md:py-20">
        <Container size="default">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <p className="blog-eyebrow">Repository understanding</p>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground">M31A Impact adds a map before the change.</h2>
              <p className="mt-4 text-sm text-foreground-muted leading-relaxed">
                M31A Impact is a local static code-intelligence subsystem. It discovers supported source and manifest files, extracts dependency relationships, and maintains an incremental, checksum-aware graph. Current providers include TypeScript AST analysis, JSON manifest parsing, and Python lexical extraction. That scope matters: Impact is not a universal semantic analyzer, and its reports should be read with the limits of the available language provider in mind.
              </p>
              <p className="mt-4 text-sm text-foreground-muted leading-relaxed">
                Developers can query index status, files, symbols, diffs, and dependency explanations from the CLI. The model can also use the read-only <code>impact_analysis</code> tool to inspect relationships before proposing changes. The execution-aware layer can read LCOV reports and map measured execution to affected files and symbol ranges. Crucially, an absent measurement is represented as unavailable rather than being misreported as zero coverage.
              </p>
              <p className="mt-4 text-sm text-foreground-muted leading-relaxed">
                The same information supports coordination. When multiple agents are assigned work, M31A can compare declared source ownership with static dependency relationships in both directions. Confirmed dependencies can block unsafe parallel assignments, while uncertain analysis remains visible instead of being treated as proof that two tasks are independent.
              </p>
            </div>
            <div className="card p-6 md:p-8">
              <p className="blog-eyebrow">A practical distinction</p>
              <h3 className="text-xl font-medium text-foreground">Evidence is not the same as an assumption.</h3>
              <ul className="space-y-4 mt-6">
                {[
                  'Known dependency: report the relationship found in the indexed graph.',
                  'Unknown reference: keep it unresolved instead of inventing an edge.',
                  'Measured coverage: report the actual LCOV-derived value.',
                  'No coverage report: show unavailable, not 0%.',
                  'Uncertain task overlap: surface uncertainty rather than approving parallel work by default.',
                ].map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-foreground-muted leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-14 md:py-20 bg-background-soft border-y border-border">
        <Container size="default">
          <div className="max-w-3xl">
            <p className="blog-eyebrow">Control and safety</p>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground">Autonomy should have visible boundaries.</h2>
            <p className="mt-4 text-sm md:text-base text-foreground-muted leading-relaxed">
              M31A separates model suggestions from tool execution. Workspace trust establishes whether a project is allowed to receive active file and shell operations. Approval modes—<code>default</code>, <code>auto_edit</code>, <code>yolo</code>, and <code>plan</code>—change how actions are authorized. Policy rules can allow, prompt for, or deny tool operations. These controls are intended to make the execution boundary explicit; they do not eliminate the need to inspect diffs, understand commands, or configure the environment appropriately.
            </p>
            <p className="mt-4 text-sm md:text-base text-foreground-muted leading-relaxed">
              For stronger isolation, M31A supports container-based sandboxing with Docker or Podman and platform-specific sandbox profiles where available. Sandbox behavior depends on the host operating system, installed runtime, and selected configuration. A sandbox reduces exposure; it is not a substitute for least privilege, backups, or careful review.
            </p>
            <p className="mt-4 text-sm md:text-base text-foreground-muted leading-relaxed">
              Credentials are handled as sensitive input, and the terminal masks API-key entry by default with an explicit reveal control. M31A also reports the credential storage backend selected by the runtime. The project continues to test the paths around trust, approval, persistence, and failure recovery because these details are part of the product—not optional polish.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-14 md:py-20">
        <Container size="default">
          <div className="max-w-3xl">
            <p className="blog-eyebrow">Extensibility and continuity</p>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground">Useful beyond a single prompt.</h2>
            <p className="mt-4 text-sm text-foreground-muted leading-relaxed">
              Model Context Protocol servers can provide external tools, resources, and prompts. Agent Skills package reusable instructions and workflows in <code>SKILL.md</code> files and can be activated when relevant. Lifecycle hooks provide controlled points around agent and tool events, while the extension system lets a project add capabilities without changing the core agent loop. The Agent Client Protocol server supports compatible clients over stdio.
            </p>
            <p className="mt-4 text-sm text-foreground-muted leading-relaxed">
              M31A includes agent-team primitives for assigning tasks, tracking ownership, coordinating bounded runs, and persisting team state. Its team coordination is informed by file ownership and dependency checks; it should not be described as unrestricted parallel autonomy. The release also includes A2A OpenID Connect discovery and PKCE-based authentication support for agents that declare the corresponding configuration, alongside configurable API-key placement.
            </p>
            <p className="mt-4 text-sm text-foreground-muted leading-relaxed">
              Session continuity is another important part of the design. History V2 introduces branch-aware conversations: <code>/rewind</code> creates an alternative branch instead of destructively truncating the original transcript. Developers can preview, pin, archive, search, and tag sessions. Existing JSON and JSONL history remains readable through additive migration paths. Branching a conversation does not silently restore workspace files; file restoration remains a separate explicit operation.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-14 md:py-20 bg-background-soft border-y border-border">
        <Container size="default">
          <div className="max-w-3xl">
            <p className="blog-eyebrow">Project status</p>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground">A current release, and a roadmap that stays a roadmap.</h2>
            <p className="mt-4 text-sm md:text-base text-foreground-muted leading-relaxed">
              M31A v{siteConfig.version} is the current published release represented on this website. It includes improvements to terminal UX, skill-activity grouping, execution-aware Impact, agent behavior graph primitives, dependency-aware team coordination, branch-aware History V2, A2A authentication, custom file exclusions, and reliability fixes. The release changelog is the authoritative record for the precise contents of each version.
            </p>
            <p className="mt-4 text-sm md:text-base text-foreground-muted leading-relaxed">
              The broader roadmap explores deeper repository intelligence, more structured execution and verification, stronger coordination, and a richer engineering workspace. Those initiatives should be understood as planned work, not as features that are all complete today. M31A is developed in public; its source, issues, release history, documentation, and contribution process are available to inspect.
            </p>
            <div className="flex flex-wrap gap-3 mt-7">
              <Link href="/changelog" className="btn btn-primary btn-md">Read the changelog <ArrowRight className="w-4 h-4" aria-hidden="true" /></Link>
              <a href={siteConfig.links.roadmap} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-md">View the roadmap <ArrowUpRight className="w-4 h-4" aria-hidden="true" /></a>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-14 md:py-20">
        <Container size="default">
          <div className="card p-7 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-7">
            <div className="max-w-2xl">
              <p className="blog-eyebrow">Built in the open</p>
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground">Follow the work. Inspect the implementation. Contribute.</h2>
              <p className="mt-3 text-sm text-foreground-muted leading-relaxed">M31A is maintained as an MIT-licensed open-source project by Eshan Roy and contributors. The repository is the source of truth for implementation and release status; this website provides an accessible overview and engineering context.</p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-md">GitHub <ArrowUpRight className="w-4 h-4" aria-hidden="true" /></a>
              <a href={siteConfig.links.docs} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-md">Documentation <ArrowUpRight className="w-4 h-4" aria-hidden="true" /></a>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
