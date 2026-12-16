'use client';

import { useState } from 'react';
import {
  Shield,
  Lock,
  CheckCircle2,
  AlertTriangle,
  Server,
  FolderGit2,
  Key,
} from 'lucide-react';
import { useLiveMetrics } from '@/components/providers/LiveMetricsProvider';

const getSecurityLayers = (version) => [
  {
    id: 'trust',
    name: '1. Workspace Trust',
    icon: Key,
    tag: '@m31a/cli · trust',
    status: 'Prompt on first use',
    description:
      'A folder must be trusted before file and shell tools act freely. Built-in provider API keys can load safely while untrusted project env overrides stay restricted.',
    mechanisms: [
      'Interactive trust prompt; /permissions trust to trust interactively',
      '--skip-trust trusts the workspace for the current session only',
      'security.folderTrust.enabled is the global toggle (default true)',
      'M31A_TRUST_WORKSPACE=true provides a non-interactive CI override',
    ],
  },
  {
    id: 'approval',
    name: '2. Four Approval Modes',
    icon: Shield,
    tag: '@m31a/core · policy',
    status: 'default · auto_edit · yolo · plan',
    description:
      'Model output never executes directly. Choose how much autonomy the agent has, including a read-only planning mode.',
    mechanisms: [
      'default: confirm actions before they run',
      'auto_edit: allow file edits automatically',
      'yolo: broad approval for trusted, isolated work',
      'plan: read-only analysis with no changes applied',
    ],
  },
  {
    id: 'policy',
    name: '3. Policy, Hooks & Clarifications',
    icon: Lock,
    tag: '@m31a/core · tools',
    status: 'allow / prompt / deny',
    description:
      'Every tool call is evaluated against policy rules and lifecycle hooks. Delegated agents needing user decisions stop as NEEDS_CLARIFICATION instead of guessing.',
    mechanisms: [
      'tools.allowed & tools.confirmationRequired enforce per-tool control',
      'ClarificationHandoffRegistry binds answers to exact delegation IDs',
      'Remote A2A clarification payloads are schema-validated before state creation',
      'Lightpanda web_fetch enforces --block-private-networks and --obey-robots',
    ],
  },
  {
    id: 'seatbelt',
    name: '4. macOS Seatbelt & Windows AppContainer',
    icon: Server,
    tag: '@m31a/cli · os sandbox',
    status: 'Fail-closed OS isolation',
    description:
      'On macOS, M31A uses sandbox-exec profiles; on Windows with networkAccess: false, commands run inside a capability-less AppContainer that fails closed.',
    mechanisms: [
      'macOS permissive-*, restrictive-*, and strict-* Seatbelt profiles',
      'Windows AppContainer + Firewall rules block inbound, outbound & loopback traffic',
      'Forbidden roots sever DACL inheritance; expanded credential deny-list (.npmrc, .pypirc, .git-credentials)',
      'Launch aborts immediately if the OS security boundary cannot be established',
    ],
  },
  {
    id: 'container',
    name: '5. Container Sandbox',
    icon: FolderGit2,
    tag: '@m31a/cli · sandboxConfig',
    status: 'Docker · Podman · LXC',
    description:
      'Container isolation separates sanitized configuration from persistent runtime state so session transcripts and checkpoints survive across runs.',
    mechanisms: [
      'M31A_SANDBOX=true|docker|podman selects the provider',
      `Image: ghcr.io/eshanized/m31a-sandbox:${version}`,
      'Persistent runtime mounted at ~/.m31a/sandbox-runtime (M31A_RUNTIME_DIR)',
      'Host ~/.m31a credentials stay isolated outside the container mount',
    ],
  },
];

function VaultReticle() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 480 480"
      fill="none"
      className="pointer-events-none absolute -right-16 top-1/2 h-[26rem] w-[26rem] -translate-y-1/2 text-[rgb(var(--border-strong))] opacity-50"
    >
      <circle cx="240" cy="240" r="96" stroke="currentColor" strokeWidth="1" />
      <circle cx="240" cy="240" r="150" stroke="currentColor" strokeWidth="1" strokeDasharray="2 8" />
      <circle cx="240" cy="240" r="206" stroke="currentColor" strokeWidth="1" />
      <line x1="0" y1="240" x2="480" y2="240" stroke="currentColor" strokeWidth="1" />
      <line x1="240" y1="0" x2="240" y2="480" stroke="currentColor" strokeWidth="1" />
      <circle cx="240" cy="240" r="3" fill="rgb(var(--signal))" />
      <circle cx="240" cy="34" r="2" fill="currentColor" />
      <circle cx="240" cy="446" r="2" fill="currentColor" />
    </svg>
  );
}

export default function SecurityArchitecture() {
  const { version } = useLiveMetrics();
  const securityLayers = getSecurityLayers(version);
  const [activeId, setActiveId] = useState('trust');
  const activeLayer = securityLayers.find((l) => l.id === activeId) || securityLayers[0];

  return (
    <div className="ticked overflow-hidden rounded-large border border-border bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/60 px-4 py-2.5 font-mono text-[10px] text-foreground-subtle sm:px-5">
        <span className="inline-flex items-center gap-2">
          <span className="status-dot" aria-hidden="true" />
          policy engine / every tool call
        </span>
        <span>allow · prompt · deny · fail-closed</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="divide-y divide-border border-b border-border bg-background lg:col-span-5 lg:border-b-0 lg:border-r">
          {securityLayers.map((layer, index) => {
            const Icon = layer.icon;
            const isSelected = activeLayer.id === layer.id;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => setActiveId(layer.id)}
                aria-pressed={isSelected}
                className={`group relative flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors sm:px-6 ${
                  isSelected
                    ? 'bg-surface text-foreground'
                    : 'text-foreground-muted hover:bg-surface/60 hover:text-foreground'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-y-0 left-0 w-px transition-colors ${
                    isSelected ? 'bg-accent' : 'bg-transparent'
                  }`}
                />
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className={`shrink-0 font-mono text-[10px] tabular-nums ${
                      isSelected ? 'text-accent' : 'text-foreground-subtle'
                    }`}
                  >
                    0{index + 1}
                  </span>
                  <div className="min-w-0">
                    <h4 className="truncate text-sm font-medium text-foreground">{layer.name}</h4>
                    <span className="mt-0.5 block truncate font-mono text-[10px] text-foreground-subtle">
                      {layer.status}
                    </span>
                  </div>
                </div>
                <Icon
                  className={`h-4 w-4 shrink-0 transition-colors ${
                    isSelected ? 'text-accent' : 'text-foreground-subtle'
                  }`}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>

        <div className="relative flex flex-col justify-between gap-6 overflow-hidden bg-background-dark p-6 text-foreground md:p-8 lg:col-span-7">
          <VaultReticle />

          <div className="relative space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-dark pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="badge badge-accent badge-sm">Active gate</span>
                  <h4 className="text-lg font-display font-medium text-foreground">
                    {activeLayer.name}
                  </h4>
                </div>
                <p className="mt-1 font-mono text-[10px] text-foreground-subtle">
                  source · {activeLayer.tag}
                </p>
              </div>
              <span className="rounded border border-border-strong px-2 py-1 font-mono text-[10px] text-signal">
                {activeLayer.status}
              </span>
            </div>

            <p className="max-w-xl text-sm leading-relaxed text-foreground">
              {activeLayer.description}
            </p>

            <div className="space-y-2.5 pt-1">
              <span className="block font-mono text-[10px] text-foreground-subtle">
                enforcement mechanisms
              </span>
              <ul className="space-y-2">
                {activeLayer.mechanisms.map((mech, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-[13px] text-foreground-muted">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-signal"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{mech}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative flex items-start gap-3 border-t border-border-dark pt-4 text-xs text-foreground-muted">
            <AlertTriangle
              className="mt-0.5 h-4 w-4 shrink-0 text-warning"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <p className="leading-relaxed">
              <strong className="font-medium text-foreground">
                Platform &amp; remote key isolation:
              </strong>{' '}
              macOS uses Seatbelt sandbox-exec, Windows fails closed inside AppContainer, and Docker,
              Podman, and LXC run on macOS and Linux. With{' '}
              <code className="font-mono text-[11px] text-foreground">m31a remote</code>, source
              code and API keys stay strictly on your workstation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
