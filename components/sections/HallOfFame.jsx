'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import GithubIcon from '@/components/ui/icons/GithubIcon';
import { fetchLiveContributors } from '@/lib/github';

const CONTRIBUTORS_GRAPH_URL = 'https://github.com/eshanized/M31A/graphs/contributors';

function ContributorCard({ contributor }) {
  return (
    <a
      href={contributor.profile_url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex min-h-[176px] flex-col justify-between gap-6 border-b border-r border-border bg-background p-5 transition-colors hover:bg-surface sm:p-6"
      aria-label={`${contributor.name} (@${contributor.login}) on GitHub`}
    >
      <div className="flex items-start gap-4">
        {contributor.avatar_url ? (
          <Image
            src={contributor.avatar_url}
            alt={`${contributor.login}'s GitHub avatar`}
            width={52}
            height={52}
            unoptimized
            className="h-[52px] w-[52px] shrink-0 rounded-full border border-border bg-surface object-cover"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full border border-border bg-surface text-foreground-subtle"
          >
            <GithubIcon className="h-5 w-5" strokeWidth={1.5} />
          </div>
        )}

        <div className="min-w-0 flex-1">
          <h3 className="truncate text-base font-medium text-foreground transition-colors group-hover:text-accent">
            {contributor.name}
          </h3>
          <p className="mt-1 truncate font-mono text-xs text-foreground-subtle">
            @{contributor.login}
          </p>
          {contributor.bio ? (
            <p className="mt-3 text-sm leading-relaxed text-foreground-muted">
              {contributor.bio}
            </p>
          ) : null}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-border pt-3 font-mono text-xs text-foreground-subtle">
        <span className="tabular-nums">
          {contributor.contributions.toLocaleString()} commits
        </span>
        <ArrowUpRight
          className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
          strokeWidth={1.5}
          aria-hidden="true"
        />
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
      <div className="mx-auto max-w-[1440px] px-6 py-12 sm:px-10 md:py-16 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-border pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-mono text-accent">
              COMMUNITY · CONTRIBUTORS
            </p>
            <h2
              id="hall-of-fame-title"
              className="font-display text-balance font-medium text-foreground"
            >
              Hall of Fame
            </h2>
          </div>

          <div className="max-w-xl">
            <p className="text-sm leading-relaxed text-foreground-muted sm:text-base">
              M31A is built in the open. This section recognizes the people whose
              commits have helped shape the project, with profile details sourced
              directly from GitHub. Automated accounts are excluded.
            </p>
            <a
              href={CONTRIBUTORS_GRAPH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
            >
              View the full contributor graph
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="pt-8" aria-live="polite" aria-busy={status === 'loading'}>
          {status === 'loading' ? (
            <p className="py-8 text-sm text-foreground-muted">
              Loading contributors from GitHub…
            </p>
          ) : null}

          {status === 'error' ? (
            <p className="py-8 text-sm text-foreground-muted">
              GitHub contributor data is temporarily unavailable. The public
              contributor graph remains available above.
            </p>
          ) : null}

          {status === 'empty' ? (
            <p className="py-8 text-sm text-foreground-muted">
              GitHub has not returned any named human contributors for M31A yet.
            </p>
          ) : null}

          {status === 'ready' ? (
            <div className="grid grid-cols-1 border-l border-t border-border sm:grid-cols-2 xl:grid-cols-3">
              {contributors.map((contributor) => (
                <ContributorCard key={contributor.login} contributor={contributor} />
              ))}
            </div>
          ) : null}
        </div>

        <p className="mt-5 text-xs leading-relaxed text-foreground-subtle">
          The list follows GitHub’s repository contributors data and reflects
          credited commits; it does not represent every issue, review, or
          discussion contribution.
        </p>
      </div>
    </section>
  );
}
