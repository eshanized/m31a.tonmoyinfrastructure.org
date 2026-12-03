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
      'tools.exclude and tools.core restrict tool discovery',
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
    <div className="w-full bg-surface rounded-xl border border-border p-5 md:p-8 space-y-6">
      <div className="space-y-3">
        <h3 className="text-xs font-mono font-medium uppercase tracking-wider text-foreground-subtle">
          Defense-in-Depth Gates
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-2.5 relative">
          {securityLayers.map((layer, index) => {
            const Icon = layer.icon;
            const isSelected = activeLayer.id === layer.id;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => setActiveId(layer.id)}
                className={`p-3.5 rounded-lg text-left transition-colors border relative flex flex-col justify-between ${
                  isSelected
                    ? 'bg-accent-subtle border-accent text-accent'
                    : 'bg-surface border-border hover:border-border-strong text-foreground-muted hover:text-foreground'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono text-foreground-subtle">
                      GATE 0{index + 1}
                    </span>
                    <div
                      className={`p-1 rounded ${
                        isSelected ? 'bg-accent text-white' : 'text-foreground-muted'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                  </div>
                  <h4 className="text-xs font-medium text-foreground leading-snug">
                    {layer.name}
                  </h4>
                </div>

                <div className="mt-3 pt-2 border-t border-border/50">
                  <span className="text-[10px] font-mono text-foreground-subtle block truncate">
                    {layer.status}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-5 rounded-lg bg-surface-muted border border-border">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-border">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-medium text-accent bg-accent-subtle px-2 py-0.5 rounded border border-accent/20">
                Active Gate
              </span>
              <h4 className="text-sm font-semibold text-foreground">
                {activeLayer.name}
              </h4>
            </div>
            <p className="text-xs font-mono text-foreground-muted mt-1">
              Source: {activeLayer.tag}
            </p>
          </div>
          <span className="text-xs px-2 py-0.5 rounded bg-surface border border-border text-foreground font-mono self-start md:self-auto">
            {activeLayer.status}
          </span>
        </div>

        <div className="mt-3.5 space-y-3">
          <p className="text-xs sm:text-sm text-foreground leading-relaxed">
            {activeLayer.description}
          </p>

          <div className="space-y-1.5">
            <span className="text-xs font-medium text-foreground block">
              Enforcement mechanisms:
            </span>
            <ul className="space-y-1">
              {activeLayer.mechanisms.map((mech, i) => (
                <li
                  key={i}
                  className="text-xs text-foreground-muted flex items-center gap-2"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>{mech}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="p-3.5 rounded-lg bg-surface border border-border flex items-start gap-2.5 text-xs text-foreground-muted">
        <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
        <p>
          <strong>Platform note:</strong> macOS uses Seatbelt sandbox-exec profiles; Docker and Podman container sandboxes work on macOS and Linux. Tool-level sandboxing can isolate individual tools. To report a vulnerability, use the private GitHub Security Advisory form linked from the community page.
        </p>
      </div>
    </div>
  );
}
