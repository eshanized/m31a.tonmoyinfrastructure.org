'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Download,
  FileCode2,
  GitBranch,
  ShieldCheck,
  Star,
  TestTube2,
} from 'lucide-react';
import GithubIcon from '@/components/ui/icons/GithubIcon';
import { siteConfig } from '@/lib/site-config';
import { formatDownloadLabel } from '@/lib/npm';
import { useLiveMetrics } from '@/components/providers/LiveMetricsProvider';
import HeroDownloadDock from './HeroDownloadDock';

const LENSES = [
  {
    id: 'dependencies',
    label: 'Dependency map',
    eyebrow: '01 / REACH',
    title: 'Follow the dependency paths.',
    description: 'A changed module is connected to the code that calls it and the routes that rely on it.',
    nodes: [
      { position: 'one', file: 'token.ts', meta: 'direct dependency', kind: 'direct' },
      { position: 'two', file: 'auth.middleware.ts', meta: 'request path', kind: 'direct' },
      { position: 'three', file: 'session-store.ts', meta: 'shared state', kind: 'downstream' },
      { position: 'four', file: '/api/session', meta: 'route consumer', kind: 'downstream' },
      { position: 'five', file: 'session.spec.ts', meta: 'related check', kind: 'test' },
    ],
    metrics: [
      { value: '03', label: 'direct paths' },
      { value: '08', label: 'downstream links' },
      { value: '04', label: 'related checks' },
    ],
  },
  {
    id: 'coverage',
    label: 'Test reach',
    eyebrow: '02 / EVIDENCE',
    title: 'See which checks cover the change.',
    description: 'Follow the paths into linked suites and make gaps visible before the agent starts editing.',
    nodes: [
      { position: 'one', file: 'session.unit.test.ts', meta: 'unit suite', kind: 'test' },
      { position: 'two', file: 'token.integration.ts', meta: 'integration suite', kind: 'test' },
      { position: 'three', file: 'auth.e2e.ts', meta: 'end-to-end path', kind: 'downstream' },
      { position: 'four', file: 'refresh.spec.ts', meta: 'related scenario', kind: 'test' },
      { position: 'five', file: 'coverage gap', meta: 'review target', kind: 'attention' },
    ],
    metrics: [
      { value: '04', label: 'linked suites' },
      { value: '02', label: 'coverage paths' },
      { value: '01', label: 'review target' },
    ],
  },
  {
    id: 'execution',
    label: 'Execution path',
    eyebrow: '03 / CONTROL',
    title: 'Keep the agent inside the guardrails.',
    description: 'Analysis informs the plan; approval, isolation and verification remain explicit steps.',
    nodes: [
      { position: 'one', file: 'Resolve scope', meta: 'inspect repository', kind: 'direct' },
      { position: 'two', file: 'Build plan', meta: 'read-only first', kind: 'direct' },
      { position: 'three', file: 'Approval gate', meta: 'human control', kind: 'attention' },
      { position: 'four', file: 'Isolated worktree', meta: 'bounded changes', kind: 'downstream' },
      { position: 'five', file: 'Verify output', meta: 'checks + review', kind: 'test' },
    ],
    metrics: [
      { value: '01', label: 'review gate' },
      { value: '01', label: 'isolated workspace' },
      { value: '∞', label: 'human control' },
    ],
  },
];

const TRACE_STEPS = [
  { number: '01', label: 'Trace', detail: 'Read the repository' },
  { number: '02', label: 'Map', detail: 'Resolve dependencies' },
  { number: '03', label: 'Plan', detail: 'Assess the change' },
  { number: '04', label: 'Approve', detail: 'Keep control' },
  { number: '05', label: 'Verify', detail: 'Check the result' },
];

function ImpactNetwork({ active }) {
  return (
    <div className="atlas-network" aria-label={'Illustrative ' + active.label + ' graph'}>
      <svg className="atlas-network__wires" viewBox="0 0 720 340" preserveAspectRatio="none" aria-hidden="true">
        <path className="atlas-wire atlas-wire--primary" d="M0 170 C72 170 72 76 146 76" />
        <path className="atlas-wire" d="M0 170 C72 170 72 264 146 264" />
        <path className="atlas-wire" d="M146 76 C235 76 236 76 330 76" />
        <path className="atlas-wire" d="M146 264 C235 264 236 264 330 264" />
        <path className="atlas-wire atlas-wire--primary" d="M330 76 C420 76 420 170 520 170" />
        <path className="atlas-wire" d="M330 264 C420 264 420 170 520 170" />
        <path className="atlas-wire atlas-wire--out" d="M520 170 C590 170 620 170 720 170" />
        <circle className="atlas-wire-node" cx="146" cy="76" r="5" />
        <circle className="atlas-wire-node" cx="146" cy="264" r="5" />
        <circle className="atlas-wire-node" cx="330" cy="76" r="5" />
        <circle className="atlas-wire-node" cx="330" cy="264" r="5" />
        <circle className="atlas-wire-node atlas-wire-node--active" cx="520" cy="170" r="7" />
      </svg>
      {active.nodes.map((node, index) => (
        <div
          className={'atlas-node atlas-node--' + node.position}
          data-kind={node.kind}
          key={node.position}
        >
          <span className="atlas-node__index">0{index + 1}</span>
          <span className="atlas-node__file">{node.file}</span>
          <span className="atlas-node__meta">{node.meta}</span>
        </div>
      ))}
      <div className="atlas-network__legend">
        <span><i className="atlas-legend-dot atlas-legend-dot--direct" /> direct</span>
        <span><i className="atlas-legend-dot atlas-legend-dot--downstream" /> downstream</span>
        <span><i className="atlas-legend-dot atlas-legend-dot--test" /> verification</span>
      </div>
    </div>
  );
}

export default function HeroSection() {
  const { repoMetrics, version, npmDownloads: downloads } = useLiveMetrics();
  const [activeLensId, setActiveLensId] = useState('dependencies');
  const activeLens = LENSES.find((lens) => lens.id === activeLensId) || LENSES[0];
  const downloadLabel = formatDownloadLabel(downloads);

  return (
    <section id="hero" className="impact-atlas" aria-labelledby="hero-title">
      <div className="atlas-shell">
        <div className="atlas-masthead">
          <div className="atlas-masthead__brand">
            <span className="atlas-brand-mark" aria-hidden="true">M</span>
            <span>M31A / ENGINEERING INTELLIGENCE</span>
          </div>
          <div className="atlas-masthead__meta">
            <span>REPOSITORY IMPACT ENGINE</span>
            <span className="atlas-masthead__version">V{version}</span>
          </div>
        </div>

        <div className="atlas-intro">
          <div className="atlas-intro__title">
            <p className="atlas-kicker"><span>01</span> / CHANGE INTELLIGENCE</p>
            <h1 id="hero-title">
              <span>One file.</span>
              <em>Many consequences.</em>
            </h1>
          </div>
          <div className="atlas-intro__aside">
            <p>
              An agent should understand the system before it changes a line.
              M31A traces dependencies, test reach and execution boundaries—then puts the next move in your hands.
            </p>
            <div className="atlas-intro__actions">
              <Link href="/getting-started" className="atlas-primary-action">
                Get started <ArrowRight aria-hidden="true" size={16} />
              </Link>
              <Link href="/features" className="atlas-text-action">
                Explore M31A <ArrowUpRight aria-hidden="true" size={15} />
              </Link>
            </div>
          </div>
        </div>

        <div className="atlas-workbench">
          <div className="atlas-workbench__top">
            <div className="atlas-workbench__identity">
              <span className="atlas-live-dot" />
              <span>CHANGE MAP</span>
              <span className="atlas-workbench__slash">/</span>
              <span className="atlas-workbench__muted">SAMPLE MONOREPO</span>
            </div>
            <span className="atlas-sample-label">ILLUSTRATIVE TRACE · NOT LIVE REPOSITORY DATA</span>
          </div>

          <div className="atlas-lenses" role="group" aria-label="Change map view">
            {LENSES.map((lens) => (
              <button
                key={lens.id}
                type="button"
                className="atlas-lens"
                data-active={activeLensId === lens.id}
                aria-pressed={activeLensId === lens.id}
                onClick={() => setActiveLensId(lens.id)}
              >
                <span>{lens.eyebrow}</span>
                <strong>{lens.label}</strong>
                <ArrowUpRight aria-hidden="true" size={14} />
              </button>
            ))}
          </div>

          <div className="atlas-map-grid" data-lens={activeLensId}>
            <div className="atlas-change-card">
              <div className="atlas-card-kicker">
                <FileCode2 aria-hidden="true" size={14} />
                <span>CHANGE INPUT</span>
              </div>
              <div className="atlas-change-card__path">packages/auth/session.ts</div>
              <div className="atlas-diff">
                <span className="atlas-diff__context">@@ session lifecycle @@</span>
                <span className="atlas-diff__remove">− return cachedSession;</span>
                <span className="atlas-diff__add">+ return refreshSession();</span>
              </div>
              <div className="atlas-change-card__foot">
                <span>1 FILE MODIFIED</span>
                <span>+1 / −1</span>
              </div>
              <div className="atlas-source-pin" aria-hidden="true" />
            </div>

            <ImpactNetwork active={activeLens} />

            <aside className="atlas-inspector" aria-live="polite">
              <div className="atlas-inspector__top">
                <span>IMPACT REPORT</span>
                <span>{activeLens.eyebrow}</span>
              </div>
              <h2>{activeLens.title}</h2>
              <p>{activeLens.description}</p>
              <div className="atlas-metrics">
                {activeLens.metrics.map((metric) => (
                  <div className="atlas-metric" key={metric.label}>
                    <strong>{metric.value}</strong>
                    <span>{metric.label}</span>
                  </div>
                ))}
              </div>
              <div className="atlas-guardrail">
                <ShieldCheck aria-hidden="true" size={16} />
                <span>Review before write. You stay in control.</span>
              </div>
            </aside>
          </div>

          <div className="atlas-workbench__foot">
            <span>TRACE DEPENDENCIES</span>
            <span className="atlas-foot-arrow">→</span>
            <span>ASSESS RISK</span>
            <span className="atlas-foot-arrow">→</span>
            <span>PLAN THE CHANGE</span>
            <span className="atlas-foot-arrow">→</span>
            <span>APPROVE EXECUTION</span>
            <span className="atlas-foot-arrow">→</span>
            <span>VERIFY</span>
          </div>
        </div>

        <div className="atlas-process">
          <div className="atlas-process__intro">
            <span>THE M31A LOOP</span>
            <strong>Reason first. Execute with boundaries.</strong>
          </div>
          <div className="atlas-process__steps">
            {TRACE_STEPS.map((step) => (
              <div className="atlas-process-step" key={step.number}>
                <span>{step.number}</span>
                <div>
                  <strong>{step.label}</strong>
                  <small>{step.detail}</small>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="atlas-bottom">
          <div className="atlas-bottom__download">
            <HeroDownloadDock />
          </div>
          <div className="atlas-proof">
            <span><Download aria-hidden="true" size={14} /> {downloadLabel}</span>
            <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer">
              <GithubIcon className="h-3.5 w-3.5" aria-hidden="true" />
              <Star aria-hidden="true" size={12} />
              {repoMetrics?.stargazers_count?.toLocaleString() || '25'} stars
            </a>
            <span><GitBranch aria-hidden="true" size={14} /> MIT · open source</span>
          </div>
        </div>
      </div>
    </section>
  );
}
