import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  KeyRound,
  Layers,
  Server,
  Shield,
  Terminal,
} from 'lucide-react';
import Badge from '@/components/ui/Badge';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import PageHeader from '@/components/ui/PageHeader';
import RemoteTrackSwitcher from '@/components/pages/RemoteTrackSwitcher';
import Reveal from '@/components/fx/Reveal';
import JsonLd from '@/components/seo/JsonLd';
import { createPageMetadata, getBreadcrumbStructuredData } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

export const metadata = createPageMetadata({
  title: 'M31A Remote Assistant Guide',
  description:
    'Step-by-step tutorial to pair Telegram with your local M31A gateway for remote task execution and inline tool approvals.',
  path: '/tutorials/telegram-remote-assistant',
  keywords: [
    'M31A Remote Assistant tutorial',
    'M31A Telegram bot setup',
    'Telegram Serverless tgcloud',
    'M31A remote gateway',
    'ACP remote coding agent',
  ],
});

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'TechArticle',
  headline: 'Complete Tutorial: M31A Remote Assistant (Telegram Integration)',
  description:
    'Step-by-step setup, architecture, CLI reference, HTTP API specification, and troubleshooting guide for M31A Remote Assistant.',
  mainEntityOfPage: siteConfig.url + '/tutorials/telegram-remote-assistant',
  author: {
    '@type': 'Person',
    name: siteConfig.author.name,
    url: siteConfig.author.url,
  },
  publisher: {
    '@type': 'Organization',
    name: siteConfig.author.organization,
    url: 'https://tonmoyinfrastructure.org',
  },
  about: {
    '@type': 'SoftwareApplication',
    name: siteConfig.fullName,
    url: siteConfig.url,
  },
};

const CREDENTIALS = [
  {
    name: 'M31A Provider API Key',
    storage: 'Local shell env or M31A Keychain (NVIDIA_API_KEY, GROQ_API_KEY, OPENROUTER_API_KEY)',
    purpose: 'Authenticates the local M31A agent core to NVIDIA NIM or compatible model providers.',
  },
  {
    name: 'Telegram Bot API Token',
    storage: 'Local Keychain (tgcloud mode) or Cloud Relay env (remote-cloud mode)',
    purpose: 'Authorizes outbound Bot API requests (sendMessage, editMessageText) from your bot.',
  },
  {
    name: 'Gateway Bearer Secret',
    storage: 'Local Keychain (gateway-auth-secret) and tgcloud/lib/config.js',
    purpose: 'Authenticates inbound HTTP requests (Authorization: Bearer) to 127.0.0.1:38470.',
  },
  {
    name: 'TGCLOUD_TOKEN or Tunnel Secret',
    storage: 'Shell env (tgcloud push) or local Keychain (relay-tunnel-secret)',
    purpose: 'Deploys Telegram Serverless handlers or authenticates /ws/tunnel via SHA-256 TOFU hash.',
  },
];

const TELEGRAM_COMMANDS = [
  { cmd: '/start [pair_payload]', desc: 'Check pairing status, setup instructions, or pair via Telegram deep link.' },
  { cmd: '/help', desc: 'Display all supported Telegram commands.' },
  { cmd: '/pair <code>', desc: 'Consume a single-use pairing code (supports /pair <https://url> <secret> <code> in multi-tenant tgcloud or /pair <gatewayId>.<code> in relay mode).' },
  { cmd: '/workspaces', desc: 'List registered local workspaces on your workstation.' },
  { cmd: '/use <workspace-id>', desc: 'Select the active workspace (clears active session when switching).' },
  { cmd: '/task <prompt>', desc: 'Submit a development task to the active workspace and session (plain text messages also trigger /task).' },
  { cmd: '/new [title]', desc: 'Start a fresh ACP session inside the active workspace.' },
  { cmd: '/sessions', desc: 'List recent remote M31A sessions across restarts.' },
  { cmd: '/resume <session-id>', desc: 'Restore an existing M31A ACP session cleanly without replaying noisy old history.' },
  { cmd: '/status [task-id]', desc: 'Inspect local gateway health, ACP status, or a specific task.' },
  { cmd: '/summary [task-id]', desc: 'Fetch a concise Telegram-safe summary of the latest or specified task.' },
  { cmd: '/result [task-id]', desc: 'Retrieve the full redacted final response of a completed task.' },
  { cmd: '/cancel [task-id]', desc: 'Cancel a queued or running task and abort any pending permission requests.' },
  { cmd: '/disconnect', desc: 'Revoke your Telegram pairing on both the bot backend and the local gateway.' },
];

const CLI_SUBCOMMANDS = [
  { sub: 'm31a remote setup', flags: '--mode serverless|relay, --bot-token, --public-url, --cloud-url, --tgcloud-dir, --yes', desc: 'Interactive wizard that generates secrets, registers a workspace, configures cloud mode, and prints exact next steps.' },
  { sub: 'm31a remote start', flags: '--foreground, --cloud, --cloud-url, --host, --port, --data-dir', desc: 'Start the M31A Remote Gateway daemon (binds 127.0.0.1:38470 by default; --foreground attaches to terminal).' },
  { sub: 'm31a remote connect', flags: '--cloud-url, --host, --port, --ttl, --data-dir', desc: 'Start local gateway + open outbound WebSocket tunnel to your self-hosted remote-cloud server and print deep-link /pair code.' },
  { sub: 'm31a remote stop', flags: '--data-dir', desc: 'Send SIGTERM to the running background daemon and wait until exit.' },
  { sub: 'm31a remote status', flags: '--json, --data-dir', desc: 'Inspect running state, bound host/port, paired users, workspaces, saved sessions, and gateway health.' },
  { sub: 'm31a remote pair', flags: '--ttl <sec>, --list, --revoke <userId|all>', desc: 'Generate a single-use 128-bit pairing code, list paired users, or revoke access.' },
  { sub: 'm31a remote workspaces', flags: 'list | add <path> [--id <id>] [--name <name>] | remove <id>', desc: 'Manage the canonicalized directory allowlist exposed to Telegram.' },
  { sub: 'm31a remote config', flags: 'show | set | set-bot-token | clear-bot-token | rotate-secret | show-secret', desc: 'Manage host/port, HTTPS URLs, approval timeout, concurrency, notification batching, and keychain secrets.' },
  { sub: 'm31a remote doctor', flags: '--data-dir', desc: 'Verify gateway secret, bot token/relay config, HTTPS URL, M31A provider auth, workspace trust, pairing state, and daemon status.' },
];

const HTTP_ENDPOINTS = [
  { method: 'GET', path: '/v1/health', auth: 'Public (rate-limited)', purpose: 'Return gateway availability, uptime, active/queued task counts, and ACP connection state.' },
  { method: 'GET', path: '/v1/status?telegramUserId=...', auth: 'Bearer + Paired User', purpose: 'Return full gateway status plus latest task summary for the authorized user.' },
  { method: 'POST', path: '/v1/pair', auth: 'Bearer + Pairing Code', purpose: 'Verify single-use 128-bit code (SHA-256 + timingSafeEqual), authorize Telegram user + chat ID, supports update_id idempotency.' },
  { method: 'POST', path: '/v1/disconnect', auth: 'Bearer + Paired User', purpose: 'Revoke a Telegram user pairing in local auth state.' },
  { method: 'GET', path: '/v1/workspaces?telegramUserId=...', auth: 'Bearer + Paired User', purpose: 'List allowlisted workspaces (IDs, display names, tildeified paths; never raw unvalidated paths).' },
  { method: 'GET', path: '/v1/sessions?telegramUserId=...', auth: 'Bearer + Paired User', purpose: 'List remote sessions stored locally by the gateway (optionally filtered by workspaceId).' },
  { method: 'POST', path: '/v1/sessions', auth: 'Bearer + Paired User', purpose: 'Create a fresh M31A ACP session in an authorized workspace.' },
  { method: 'POST', path: '/v1/sessions/:id/resume', auth: 'Bearer + Paired User', purpose: 'Load and bind an existing ACP session across gateway restarts (verifies owner + workspace match).' },
  { method: 'GET', path: '/v1/tasks?telegramUserId=...', auth: 'Bearer + Paired User', purpose: 'List recent tasks for the user alongside live gateway counters.' },
  { method: 'POST', path: '/v1/tasks', auth: 'Bearer + Paired User', purpose: 'Validate payload with Zod, persist task record, enqueue onto ACP session, and return 202 promptly.' },
  { method: 'GET', path: '/v1/tasks/:id/summary', auth: 'Bearer + Task Owner', purpose: 'Return compact redacted status + summary for taskId or "latest".' },
  { method: 'GET', path: '/v1/tasks/:id/result', auth: 'Bearer + Task Owner', purpose: 'Return final redacted response/error/stopReason for taskId or "latest".' },
  { method: 'POST', path: '/v1/tasks/:id/cancel', auth: 'Bearer + Task Owner', purpose: 'Cancel queued task or send ACP session/cancel + fail-closed cancel on pending approvals ("active" supported).' },
  { method: 'POST', path: '/v1/approvals/:id', auth: 'Bearer + Request Owner', purpose: 'Resolve pending ACP permission prompt with allow_once or reject (enforces chat match, expiry, and idempotency).' },
];

const breadcrumbData = getBreadcrumbStructuredData([
  { name: 'Home', href: '/' },
  { name: 'Telegram Remote Guide', href: '/tutorials/telegram-remote-assistant' },
]);

export default function TelegramRemoteAssistantTutorialPage() {
  return (
    <div className="w-full bg-background">
      <JsonLd data={structuredData} />
      <JsonLd data={breadcrumbData} />

      <PageHeader
        eyebrow="Tutorial · m31a remote"
        title="M31A Remote Assistant: Complete Setup & Reference Guide"
        description={
          <>
            Control your locally running M31A coding agent from Telegram while keeping all source code, shell commands, sandbox rules, provider credentials, and ACP sessions strictly on your own workstation. Choose{' '}
            <strong className="text-foreground">Telegram Serverless</strong> or the{' '}
            <strong className="text-foreground">Self-Hosted WebSocket Relay</strong>.
          </>
        }
        badges={
          <>
            <Badge variant="accent" size="sm">Complete Tutorial</Badge>
            <Badge variant="default" size="sm">User-Hosted Cloud</Badge>
            <Badge variant="default" size="sm">ACP over stdio</Badge>
          </>
        }
        actions={
          <>
            <Button href="#guided-setup" variant="accent" size="md" icon={ArrowRight} iconPosition="right">
              Start with m31a remote setup
            </Button>
            <Link
              href="/blog/2026-12-07-m31a-telegram-remote-assistant"
              className="btn btn-outline btn-md bg-surface"
            >
              Architecture Deep Dive
            </Link>
          </>
        }
      />

      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 border-b border-border">
        {/* Sticky Left Tutorial Index */}
        <aside className="lg:col-span-3 lg:border-r lg:border-border-dark bg-background-dark p-6 text-foreground sm:p-8">
          <nav className="lg:sticky lg:top-20 space-y-2" aria-label="Tutorial sections">
            <p className="mb-3 inline-flex items-center gap-2 font-mono text-[10px] text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              guide sections
            </p>
            {[
              { href: '#architecture-heading', num: '01', label: 'Architecture & Cloud' },
              { href: '#prereq-heading', num: '02', label: 'Credentials & Prereqs' },
              { href: '#setup-heading', num: '03', label: 'Guided Setup' },
              { href: '#track-a-heading', num: '04', label: 'Track A: tgcloud' },
              { href: '#track-b-heading', num: '05', label: 'Track B: Relay' },
              { href: '#workflow-heading', num: '06', label: 'Pairing & Workflow' },
              { href: '#cli-ref-heading', num: '07', label: 'CLI Reference' },
              { href: '#api-ref-heading', num: '08', label: 'Local HTTP API' },
              { href: '#security-heading', num: '09', label: 'Security & Troubleshooting' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="flex items-center gap-2.5 py-1.5 text-xs text-foreground-muted hover:text-accent transition-colors"
              >
                <span className="font-mono text-foreground-subtle tabular-nums">{item.num}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>
        </aside>

        <Reveal className="lg:col-span-9 min-w-0 p-6 sm:p-10 lg:p-12 border-t lg:border-t-0 border-border [&_code]:break-words">

        {/* Architecture & Ownership */}
        <section className="max-w-5xl mb-14" aria-labelledby="architecture-heading">
          <h2 id="architecture-heading" className="text-2xl md:text-3xl font-medium text-foreground mb-4 flex items-center gap-2 scroll-mt-20">
            <Layers className="w-6 h-6 text-accent" aria-hidden="true" />
            1. Architecture & Cloud Ownership
          </h2>
          <p className="text-sm md:text-base text-foreground-muted leading-relaxed mb-5">
            M31A maintainers do not operate a hosted multi-tenant SaaS proxy holding user tokens or workspace access. You create your own Telegram bot via <code>@BotFather</code> and pick one of two user-owned deployment models:
          </p>
          <div className="mb-6">
            <RemoteTrackSwitcher />
          </div>
          <Card variant="terminal" ticked className="p-5 overflow-x-auto">
            <pre className="text-xs md:text-sm font-mono leading-relaxed text-[#dadada]">{`Telegram App (Private Direct Chat)
        |
        v
Your Telegram Bot (@YourM31ABot)
        |
        +--> Track A: Telegram Serverless (integrations/telegram-serverless)
        |      '-- Authenticated HTTPS (Bearer secret) via your HTTPS tunnel
        |
        +--> Track B: Self-Hosted Cloud Relay (integrations/remote-cloud)
               '-- Outbound WebSocket /ws/tunnel from workstation (no inbound ports)
        |
        v
M31A Remote Gateway (packages/cli/src/remote/, bound to 127.0.0.1:38470)
  - Single-use 128-bit pairing + strict numeric telegramUserId check
  - Canonicalized workspace allowlist + fail-closed trust checks
  - Durable task queue, per-session serialization, ACP approval coordinator
        |
        v (ACP @agentclientprotocol/sdk 0.16.1 over stdio ndJsonStream)
Managed M31A ACP Subprocess (m31a --acp) --> M31A Core Tools, Sandbox, Policies & Providers`}</pre>
          </Card>
        </section>

        {/* Prerequisites & Credentials */}
        <section className="max-w-5xl mb-14" aria-labelledby="prereq-heading">
          <h2 id="prereq-heading" className="text-2xl md:text-3xl font-medium text-foreground mb-4 flex items-center gap-2">
            <KeyRound className="w-6 h-6 text-accent" aria-hidden="true" />
            2. Prerequisites & Four-Credential Separation
          </h2>
          <ul className="list-disc pl-6 space-y-1.5 text-sm md:text-base text-foreground-muted mb-6">
            <li><strong>Node.js 20+</strong> with M31A installed (<code>npm install -g m31a</code> or built from source with <code>npm run bundle</code>).</li>
            <li>A working local M31A provider credential (<code>NVIDIA_API_KEY</code>, <code>GROQ_API_KEY</code>, <code>OPENROUTER_API_KEY</code>, or OS keychain login via <code>/auth</code>).</li>
            <li>A personal Telegram Bot created via <code>@BotFather</code> (<code>/newbot</code>).</li>
            <li>Track A only: <code>TGCLOUD_TOKEN</code> from Telegram Serverless + an HTTPS tunnel (<code>cloudflared</code>, Tailscale Funnel, Caddy, or Nginx). Track B only: a Docker/Node host with a public HTTPS URL.</li>
          </ul>
          <div className="overflow-x-auto rounded-lg border border-border bg-surface">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-border bg-surface-muted/60">
                  <th className="p-3.5 font-medium text-foreground">Credential</th>
                  <th className="p-3.5 font-medium text-foreground">Where It Lives</th>
                  <th className="p-3.5 font-medium text-foreground">Responsibility</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {CREDENTIALS.map((cred) => (
                  <tr key={cred.name}>
                    <td className="p-3.5 font-medium text-foreground">{cred.name}</td>
                    <td className="p-3.5 font-mono text-xs text-foreground-muted">{cred.storage}</td>
                    <td className="p-3.5 text-foreground-muted">{cred.purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Fast Guided Setup */}
        <section id="guided-setup" className="max-w-5xl mb-14 scroll-mt-20" aria-labelledby="setup-heading">
          <h2 id="setup-heading" className="text-2xl md:text-3xl font-medium text-foreground mb-4 flex items-center gap-2">
            <Terminal className="w-6 h-6 text-accent" aria-hidden="true" />
            3. Fastest Start: <code>m31a remote setup</code>
          </h2>
          <p className="text-sm md:text-base text-foreground-muted leading-relaxed mb-4">
            Run the guided wizard inside the repository you want to control remotely. It checks/generates your 256-bit gateway secret, authorizes the workspace, configures your chosen cloud backend, and prints exact commands plus a single-use pairing code:
          </p>
          <Card variant="terminal" ticked className="p-5 overflow-x-auto mb-4">
            <pre className="text-xs md:text-sm font-mono leading-relaxed text-[#dadada]">{`cd /path/to/your/project
m31a remote setup

# Non-interactive serverless setup example (auto-writes tgcloud/lib/config.js):
m31a remote setup \\
  --mode serverless \\
  --bot-token "123456789:ABC_your_bot_token" \\
  --public-url "https://your-tunnel.trycloudflare.com" \\
  --tgcloud-dir ./integrations/telegram-serverless \\
  --yes

# Non-interactive self-hosted relay setup example:
m31a remote setup \\
  --mode relay \\
  --cloud-url "https://relay.yourdomain.com" \\
  --yes`}</pre>
          </Card>
        </section>

        {/* Track A */}
        <section className="max-w-5xl mb-14" aria-labelledby="track-a-heading">
          <h2 id="track-a-heading" className="text-2xl md:text-3xl font-medium text-foreground mb-4">
            4. Track A Tutorial: User-Hosted Telegram Serverless (<code>tgcloud</code>)
          </h2>
          <div className="space-y-6">
            <Card className="p-6">
              <p className="text-xs font-mono text-accent mb-1">Step 01 · Telegram bot &amp; serverless token</p>
              <h3 className="text-lg font-medium text-foreground">Create your bot and enable Telegram Serverless</h3>
              <ol className="mt-2 list-decimal pl-5 space-y-1.5 text-sm text-foreground-muted">
                <li>Message <code>@BotFather</code> in Telegram, run <code>/newbot</code>, and copy the Bot API token.</li>
                <li>Enable Telegram Serverless for your bot following <a className="underline underline-offset-4 text-foreground" href="https://core.telegram.org/bots/serverless" target="_blank" rel="noopener noreferrer">core.telegram.org/bots/serverless</a> and export your Serverless CLI token as <code>TGCLOUD_TOKEN</code>.</li>
              </ol>
            </Card>

            <Card className="p-6">
              <p className="text-xs font-mono text-accent mb-1">Step 02 · Local gateway &amp; HTTPS tunnel</p>
              <h3 className="text-lg font-medium text-foreground">Initialize M31A Remote Gateway &amp; expose <code>127.0.0.1:38470</code></h3>
              <pre className="mt-3 overflow-x-auto rounded-[8px] border border-[#3a474d] bg-[#171f23] text-[#dadada] p-4 text-xs md:text-sm font-mono">{`# Store Bot API token in OS keychain (for progress & approval button updates)
m31a remote config set-bot-token

# Generate gateway bearer secret & register an authorized workspace
m31a remote config rotate-secret
m31a remote workspaces add my-app /path/to/my-app --name "My App"

# Check provider auth, folder trust, and credentials
m31a remote doctor

# Start the background gateway daemon (127.0.0.1:38470)
m31a remote start
m31a remote status

# In another terminal (or systemd service), expose the loopback gateway via HTTPS:
cloudflared tunnel --url http://127.0.0.1:38470`}</pre>
              <p className="mt-3 text-xs text-foreground-muted">
                Prefer Tailscale, Caddy, or Nginx instead of Cloudflare Tunnel? Any reverse proxy forwarding an <code>https://</code> origin cleanly to <code>http://127.0.0.1:38470</code> works.
              </p>
            </Card>

            <Card className="p-6">
              <p className="text-xs font-mono text-accent mb-1">Step 03 · Deploy Telegram Serverless handlers</p>
              <h3 className="text-lg font-medium text-foreground">Push code and apply SQLite migrations</h3>
              <pre className="mt-3 overflow-x-auto rounded-[8px] border border-[#3a474d] bg-[#171f23] text-[#dadada] p-4 text-xs md:text-sm font-mono">{`cd integrations/telegram-serverless
cp tgcloud/lib/config.example.js tgcloud/lib/config.js

# Print your local bearer secret so you can paste it into config.js:
m31a remote config show-secret

# Edit tgcloud/lib/config.js with:
#   GATEWAY_URL    = 'https://<your-tunnel-domain>'
#   GATEWAY_SECRET = '<your-256-bit-bearer-secret>'

# Verify locally first with Vitest:
npm test

# Deploy handlers and apply SQLite schema migrations separately:
export TGCLOUD_TOKEN="<your-telegram-serverless-token>"
npx tgcloud push
npx tgcloud migrate --dry-run
npx tgcloud migrate`}</pre>
              <p className="mt-3 text-xs text-foreground-muted leading-relaxed">
                <strong>Multi-user mode note:</strong> If you share a single <code>tgcloud</code> bot among trusted teammates who each run their own gateway, <code>integrations/telegram-serverless</code> also supports per-user credentials in SQLite via <code>/pair https://&lt;user-gateway&gt; &lt;user-secret&gt; &lt;code&gt;</code>.
              </p>
            </Card>
          </div>
        </section>

        {/* Track B */}
        <section className="max-w-5xl mb-14" aria-labelledby="track-b-heading">
          <h2 id="track-b-heading" className="text-2xl md:text-3xl font-medium text-foreground mb-4 flex flex-wrap items-center gap-x-2 gap-y-1">
            <Server className="w-6 h-6 text-accent shrink-0" aria-hidden="true" />
            <span>
              5. Track B Tutorial: Self-Hosted Cloud Relay (<code className="break-all">integrations/remote-cloud</code>)
            </span>
          </h2>
          <p className="text-sm md:text-base text-foreground-muted leading-relaxed mb-4">
            If your workstation sits behind strict corporate NAT where running <code>cloudflared</code> is inconvenient, deploy <code>integrations/remote-cloud</code> once on a small VPS or container host you control:
          </p>
          <Card className="p-6 mb-4">
            <pre className="overflow-x-auto rounded-[8px] border border-[#3a474d] bg-[#171f23] text-[#dadada] p-4 text-xs md:text-sm font-mono">{`# On your server / VPS / Docker host:
cd integrations/remote-cloud
docker build -t m31a-remote-cloud .
docker run -d --name m31a-cloud \\
  -p 8787:8787 \\
  -v m31a_cloud_data:/data \\
  -e TELEGRAM_BOT_TOKEN="123456789:ABC_your_bot_token" \\
  -e TELEGRAM_POLLING="true" \\
  m31a-remote-cloud

# Put TLS/HTTPS in front of port 8787 (supporting WebSocket upgrades at /ws/tunnel).
# Health check: curl https://relay.yourdomain.com/health`}</pre>
            <p className="mt-3 text-sm text-foreground-muted leading-relaxed">
              Then, on any development workstation (zero <code>@BotFather</code> token required on the laptop):
            </p>
            <pre className="mt-3 overflow-x-auto rounded-[8px] border border-[#3a474d] bg-[#171f23] text-[#dadada] p-4 text-xs md:text-sm font-mono">{`cd /path/to/your/project
m31a remote connect --cloud-url https://relay.yourdomain.com`}</pre>
            <p className="mt-3 text-xs text-foreground-muted leading-relaxed">
              <code>m31a remote connect</code> opens a persistent WebSocket to <code>wss://relay.yourdomain.com/ws/tunnel</code> using a TOFU SHA-256-registered <code>gatewayId</code> + <code>tunnelSecret</code>, forwards requests into local <code>127.0.0.1</code>, routes notifications back through the relay strictly scoped to your paired <code>chat_id</code>, and prints a one-click <code>https://t.me/&lt;Bot&gt;?start=pair_...</code> deep link.
            </p>
          </Card>
        </section>

        {/* Daily Telegram Workflow */}
        <section className="max-w-5xl mb-14" aria-labelledby="workflow-heading">
          <h2 id="workflow-heading" className="text-2xl md:text-3xl font-medium text-foreground mb-4">
            6. Pairing & Daily Telegram Workflow
          </h2>
          <Card className="p-6 mb-6">
            <pre className="overflow-x-auto rounded-[8px] border border-[#3a474d] bg-[#171f23] text-[#dadada] p-4 text-xs md:text-sm font-mono">{`# 1. Generate a single-use pairing code on your workstation (or use the link from connect/setup):
m31a remote pair

# 2. In a private Telegram chat with your bot:
/pair 68c50df132c4eacc103ca81c4934c364
/workspaces
/use my-app
/task Inspect test flakiness in packages/cli/src/acp and propose a minimal fix`}</pre>
          </Card>
          <div className="overflow-x-auto rounded-lg border border-border bg-surface mb-6">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-border bg-surface-muted/60">
                  <th className="p-3.5 font-medium text-foreground">Command</th>
                  <th className="p-3.5 font-medium text-foreground">Behavior</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {TELEGRAM_COMMANDS.map((item) => (
                  <tr key={item.cmd}>
                    <td className="p-3.5 font-mono text-xs font-medium text-accent whitespace-nowrap">{item.cmd}</td>
                    <td className="p-3.5 text-foreground-muted">{item.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Card variant="soft" className="p-5">
            <h3 className="text-base font-medium text-foreground mb-2">How Interactive Tool Approvals & Concurrency Work</h3>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-foreground-muted">
              <li>When M31A requests <code>session/request_permission</code> over ACP, the task enters <code>waiting_approval</code> and Telegram sends an approval card with operation type, redacted target, truncated diff/command preview, and inline <strong>Allow once</strong> (<code>ap:a:...</code>) / <strong>Reject</strong> (<code>ap:r:...</code>) buttons.</li>
              <li>Unanswered approval requests automatically expire after 5 minutes (<code>DEFAULT_APPROVAL_TIMEOUT_MS</code>) and resolve with <code>cancelled</code> (fail-closed).</li>
              <li>Prompts targeting different sessions run up to <code>maxConcurrentTasks</code> (default <code>2</code>), while prompts for the same <code>sessionId</code> serialize cleanly in a FIFO queue so parallel turns never abort an active ACP turn.</li>
            </ul>
          </Card>
        </section>

        {/* CLI Reference */}
        <section className="max-w-5xl mb-14" aria-labelledby="cli-ref-heading">
          <h2 id="cli-ref-heading" className="text-2xl md:text-3xl font-medium text-foreground mb-4">
            7. Complete <code>m31a remote</code> CLI Reference
          </h2>
          <div className="overflow-x-auto rounded-lg border border-border bg-surface">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-border bg-surface-muted/60">
                  <th className="p-3.5 font-medium text-foreground">Subcommand</th>
                  <th className="p-3.5 font-medium text-foreground">Key Options & Arguments</th>
                  <th className="p-3.5 font-medium text-foreground">Purpose</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {CLI_SUBCOMMANDS.map((row) => (
                  <tr key={row.sub}>
                    <td className="p-3.5 font-mono text-xs font-medium text-accent whitespace-nowrap">{row.sub}</td>
                    <td className="p-3.5 font-mono text-xs text-foreground-muted">{row.flags}</td>
                    <td className="p-3.5 text-foreground-muted">{row.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* HTTP API Reference */}
        <section className="max-w-5xl mb-14" aria-labelledby="api-ref-heading">
          <h2 id="api-ref-heading" className="text-2xl md:text-3xl font-medium text-foreground mb-4">
            8. Versioned Local Gateway HTTP API (<code>/v1</code>)
          </h2>
          <p className="text-sm text-foreground-muted mb-4 leading-relaxed">
            Every route except <code>/v1/health</code> requires <code>Authorization: Bearer &lt;gatewaySecret&gt;</code>, validates inputs with Zod, caps request bodies at <code>256 KiB</code>, enforces sliding-window rate limits (<code>120 req / 60s</code>), and supports replay-safe idempotency via Telegram <code>updateId</code> or <code>X-Idempotency-Key</code>.
          </p>
          <div className="overflow-x-auto rounded-lg border border-border bg-surface">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-border bg-surface-muted/60">
                  <th className="p-3.5 font-medium text-foreground">Method & Endpoint</th>
                  <th className="p-3.5 font-medium text-foreground">Auth</th>
                  <th className="p-3.5 font-medium text-foreground">Behavior</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {HTTP_ENDPOINTS.map((ep) => (
                  <tr key={`${ep.method}-${ep.path}`}>
                    <td className="p-3.5 font-mono text-xs font-medium text-accent whitespace-nowrap">
                      {ep.method} {ep.path}
                    </td>
                    <td className="p-3.5 text-xs text-foreground-muted whitespace-nowrap">{ep.auth}</td>
                    <td className="p-3.5 text-foreground-muted">{ep.purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Security, State & Troubleshooting */}
        <section className="max-w-5xl mb-12" aria-labelledby="security-heading">
          <h2 id="security-heading" className="text-2xl md:text-3xl font-medium text-foreground mb-4 flex items-center gap-2">
            <Shield className="w-6 h-6 text-accent" aria-hidden="true" />
            9. Security Invariants, Local State & Troubleshooting
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Card className="p-6">
              <h3 className="text-lg font-medium text-foreground mb-2">Operational State Layout</h3>
              <p className="text-xs font-mono text-foreground-muted mb-3">Default directory: ~/.m31a/remote/ (override: --data-dir or M31A_REMOTE_DATA_DIR)</p>
              <ul className="space-y-1.5 text-sm text-foreground-muted">
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" aria-hidden="true" /><span><code>gateway.lock.json</code> — Exclusive PID + claimId lock preventing duplicate daemons</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" aria-hidden="true" /><span><code>config.json</code> — Host/port defaults, allowlisted workspaces, tuning thresholds</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" aria-hidden="true" /><span><code>auth.json</code> — Hashed pending pairing challenge &amp; authorized numeric user IDs</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" aria-hidden="true" /><span><code>sessions.json</code>, <code>tasks.json</code>, <code>idempotency.json</code>, and redacted <code>logs/acp-stderr.log</code></span></li>
              </ul>
            </Card>
            <Card className="p-6">
              <h3 className="text-lg font-medium text-foreground mb-2">Quick Troubleshooting</h3>
              <ul className="space-y-2 text-sm text-foreground-muted">
                <li><strong>Run diagnostics first:</strong> <code>m31a remote doctor</code> flags missing keychain tokens, non-HTTPS URLs, provider auth errors, and untrusted workspaces.</li>
                <li><strong>Gateway unreachable from Telegram:</strong> Confirm <code>m31a remote status</code> reports running on <code>127.0.0.1:38470</code> and verify your tunnel/reverse proxy forwards HTTPS traffic without stripping <code>Authorization</code>.</li>
                <li><strong>Pending approval missed:</strong> Approvals expire closed after 5 minutes; re-run or check status with <code>/status</code>.</li>
                <li><strong>Lost device or compromised Telegram account:</strong> Immediately run <code>m31a remote pair --revoke all</code> and <code>m31a remote config rotate-secret</code> locally.</li>
              </ul>
            </Card>
          </div>
        </section>

        <nav className="max-w-5xl pt-6 border-t border-border flex flex-wrap gap-4 text-sm" aria-label="Related resources">
          <Link className="underline underline-offset-4 text-foreground" href="/blog/2026-12-07-m31a-telegram-remote-assistant">
            Engineering Deep Dive Blog Post
          </Link>
          <Link className="underline underline-offset-4 text-foreground" href="/integrations">
            Providers &amp; Integrations
          </Link>
          <Link className="underline underline-offset-4 text-foreground" href="/security">
            Security &amp; Sandboxing
          </Link>
          <a
            className="underline underline-offset-4 text-foreground"
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            M31A GitHub Repository
          </a>
        </nav>
        </Reveal>
      </div>
    </div>
  );
}
