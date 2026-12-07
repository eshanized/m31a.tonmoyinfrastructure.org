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
      'A folder must be trusted before file and shell tools act freely. Trust is explicit, local, and easy to control.',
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
    name: '3. Tool Policy & Hooks',
    icon: Lock,
    tag: '@m31a/core · tools',
    status: 'allow / prompt / deny',
    description:
      'Every tool call is evaluated against policy rules and lifecycle hooks before it touches the workspace.',
    mechanisms: [
      'tools.allowed bypasses confirmation for named tools',
      'tools.confirmationRequired forces confirmation on specific tools',
      'JSON-in/JSON-out hooks run on lifecycle events',
      'Lightpanda web_fetch enforces --block-private-networks and --obey-robots',
    ],
  },
  {
    id: 'seatbelt',
    name: '4. macOS Seatbelt',
    icon: Server,
    tag: '@m31a/cli · sandbox',
    status: 'sandbox-exec profiles',
    description:
      'On macOS, M31A uses sandbox-exec with selectable profiles that constrain reads, writes, and network access.',
    mechanisms: [
      'permissive-*, restrictive-*, and strict-* profile groups',
      '-open allows outbound networking; -proxied routes through a proxy',
      'SEATBELT_PROFILE selects a built-in or custom profile',
      'Custom profiles live in .m31a/sandbox-macos-<profile>.sb',
    ],
  },
  {
    id: 'container',
    name: '5. Container Sandbox',
    icon: FolderGit2,
    tag: '@m31a/cli · sandboxConfig',
    status: 'Docker · Podman · LXC',
    description:
      'Container isolation is available on macOS and Linux. The sandbox starts and is removed automatically around each session.',
    mechanisms: [
      'M31A_SANDBOX=true|docker|podman selects the provider',
      `Image: ghcr.io/eshanized/m31a-sandbox:${version}`,
      'Project and temp directories mounted read-write; new files mapped to your user',
      'SANDBOX_MOUNTS, SANDBOX_PORTS, and SANDBOX_ENV customize the container',
    ],
  },
];

export default function SecurityArchitecture() {
  const { version } = useLiveMetrics();
  const securityLayers = getSecurityLayers(version);
  const [activeId, setActiveId] = useState('trust');
  const activeLayer = securityLayers.find((l) => l.id === activeId) || securityLayers[0];

  return (
    <div className="border border-border rounded-[10px] overflow-hidden bg-surface">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Vertical Gate Stack */}
        <div className="lg:col-span-5 divide-y divide-border lg:border-r lg:border-border bg-background">
          {securityLayers.map((layer, index) => {
            const Icon = layer.icon;
            const isSelected = activeLayer.id === layer.id;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => setActiveId(layer.id)}
                aria-pressed={isSelected}
                className={`w-full p-4 sm:px-5 text-left transition-colors flex items-center justify-between gap-4 border-l-2 ${
                  isSelected
                    ? 'bg-surface border-l-accent text-foreground'
                    : 'border-l-transparent text-foreground-muted hover:text-foreground hover:bg-surface/60'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className={`text-xs font-mono tabular-nums shrink-0 ${isSelected ? 'text-accent' : 'text-foreground-subtle'}`}>
                    0{index + 1}
                  </span>
                  <div className="min-w-0">
                    <h4 className="text-sm font-medium text-foreground truncate">
                      {layer.name}
                    </h4>
                    <span className="text-xs font-mono text-foreground-subtle block truncate mt-0.5">
                      {layer.status}
                    </span>
                  </div>
                </div>
                <Icon className={`w-4 h-4 shrink-0 ${isSelected ? 'text-accent' : 'text-foreground-subtle'}`} strokeWidth={1.5} aria-hidden="true" />
              </button>
            );
          })}
        </div>

        {/* Right: Active Gate Specification */}
        <div className="lg:col-span-7 p-6 md:p-8 flex flex-col justify-between gap-6 border-t lg:border-t-0 border-border">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="badge badge-accent badge-sm">Active gate</span>
                  <h4 className="text-lg font-display font-medium text-foreground">
                    {activeLayer.name}
                  </h4>
                </div>
                <p className="text-xs font-mono text-foreground-subtle mt-1">
                  Source: {activeLayer.tag}
                </p>
              </div>
              <span className="badge badge-sm badge-default">{activeLayer.status}</span>
            </div>

            <p className="text-sm text-foreground leading-relaxed">
              {activeLayer.description}
            </p>

            <div className="space-y-2.5 pt-1">
              <span className="text-xs font-mono text-foreground-subtle block">
                Enforcement mechanisms
              </span>
              <ul className="space-y-2">
                {activeLayer.mechanisms.map((mech, i) => (
                  <li
                    key={i}
                    className="text-sm text-foreground-muted flex items-start gap-2.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                    <span>{mech}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="p-4 rounded-[8px] bg-background-soft border border-border flex items-start gap-3 text-xs sm:text-sm text-foreground-muted">
            <AlertTriangle className="w-4 h-4 text-warning shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
            <p>
              <strong className="text-foreground">Platform &amp; remote key isolation:</strong> macOS uses Seatbelt sandbox-exec profiles; Docker, Podman, and LXC container sandboxes run on macOS and Linux. With <code className="text-xs font-mono">m31a remote</code>, source code and API keys stay strictly on your workstation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
