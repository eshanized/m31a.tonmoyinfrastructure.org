'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import GithubIcon from '@/components/ui/icons/GithubIcon';
import { fetchLiveContributors } from '@/lib/github';
import Reveal from '@/components/fx/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';

const CONTRIBUTORS_GRAPH_URL = 'https://github.com/eshanized/M31A/graphs/contributors';

function ContributorCard({ contributor }) {
  return (
    <a
      href={contributor.profile_url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex min-w-0 items-start gap-4 rounded-2xl border border-border bg-surface p-4 transition-colors hover:border-border-strong hover:bg-surface-muted/50"
      aria-label={`${contributor.name} (@${contributor.login}) on GitHub`}
    >
      {contributor.avatar_url ? (
        <Image
          src={contributor.avatar_url}
          alt={`${contributor.login}'s GitHub avatar`}
          width={44}
          height={44}
          unoptimized
          className="h-11 w-11 shrink-0 rounded-full border border-border bg-surface object-cover grayscale transition-all duration-300 group-hover:grayscale-0"
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-foreground-subtle"
        >
          <GithubIcon className="h-4 w-4" strokeWidth={1.5} />
        </div>
      )}

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-sm font-medium text-foreground transition-colors group-hover:text-accent">
              {contributor.name}
            </h3>
            <p className="mt-0.5 truncate font-mono text-[10px] text-foreground-subtle">
              @{contributor.login}
            </p>
          </div>
          <ArrowUpRight
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-foreground-subtle transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </div>

        {contributor.bio ? (
          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-foreground-muted">
            {contributor.bio}
          </p>
        ) : null}

        <p className="mt-2 font-mono text-[10px] tabular-nums text-foreground-subtle">
          {contributor.contributions.toLocaleString()} commits
        </p>
      </div>
    </a>
  );
}

export default function HallOfFame() {
  const [contributors, setContributors] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    let active = true;

    fetchLiveContributors()
      .then((result) => {
        if (!active) return;
        if (!Array.isArray(result)) {
          setStatus('error');
          return;
        }

        setContributors(result);
        setStatus(result.length > 0 ? 'ready' : 'empty');
      })
      .catch(() => {
        if (active) setStatus('error');
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="hall-of-fame"
      aria-labelledby="hall-of-fame-title"
      className="w-full border-b border-border bg-background"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 md:py-16 lg:px-12">
        <SectionHeading
          index="01"
          label="crew / contributors"
          title="Hall of Fame"
          description="M31A is built in the open. These are the people whose commits shape the project, sourced directly from GitHub. Automated accounts are excluded."
          action={
            <a
              href={CONTRIBUTORS_GRAPH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] text-accent transition-colors hover:text-accent-hover"
            >
              full contributor graph
              <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
            </a>
          }
        />

        <div className="pt-2" aria-live="polite" aria-busy={status === 'loading'}>
          {status === 'loading' ? (
            <p className="py-8 font-mono text-xs text-foreground-muted">
              loading contributors from github…
            </p>
          ) : null}

          {status === 'error' || status === 'empty' ? (
            <div className="my-6 flex flex-col items-start justify-between gap-4 rounded border border-border bg-surface/60 p-5 sm:flex-row sm:items-center">
              <div className="space-y-1">
                <p className="inline-flex items-center gap-2 font-mono text-[10px] text-foreground-subtle">
                  <span className="h-1 w-1 rounded-full bg-warning" aria-hidden="true" />
                  crew signal {status === 'error' ? 'temporarily unavailable' : 'not yet returned'}
                </p>
                <p className="text-xs leading-relaxed text-foreground-muted">
                  {status === 'error'
                    ? 'GitHub did not return contributor data for this request. The public graph is still live.'
                    : 'GitHub has not returned any named human contributors for M31A yet.'}
                </p>
              </div>
              <a
                href={CONTRIBUTORS_GRAPH_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-sm shrink-0"
              >
                open contributor graph
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          ) : null}

          {status === 'ready' ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {contributors.map((contributor) => (
                <ContributorCard key={contributor.login} contributor={contributor} />
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
