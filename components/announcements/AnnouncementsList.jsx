'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Calendar, Tag, ArrowRight, ExternalLink, Shield, Cpu, Code2 } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Reveal from '@/components/fx/Reveal';

const CATEGORY_ICONS = {
  Release: Tag,
  Ecosystem: Cpu,
  Security: Shield,
  'Developer Tools': Code2,
};

export default function AnnouncementsList({ announcements = [] }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [avatarError, setAvatarError] = useState(false);

  const categories = ['All', ...new Set(announcements.map((a) => a.category).filter(Boolean))];

  const filtered =
    selectedCategory === 'All'
      ? announcements
      : announcements.filter((a) => a.category === selectedCategory);

  const featured = announcements.find((a) => a.featured) || announcements[0];

  return (
    <div className="space-y-10">
      {featured && selectedCategory === 'All' && (
        <Reveal>
        <div className="ticked border border-border rounded-large overflow-hidden bg-surface grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-8 p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="default" size="sm">Featured</Badge>
              <Badge variant="accent" size="sm">{featured.badge || featured.category}</Badge>
              <span className="inline-flex items-center gap-1.5 text-xs text-foreground-subtle font-mono tabular-nums">
                <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} />
                {new Date(featured.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </span>
            </div>

            <div className="space-y-2">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-display font-medium text-foreground text-balance">
                {featured.title}
              </h2>
              <p className="text-sm text-foreground-muted leading-relaxed">
                {featured.summary}
              </p>
            </div>

            {featured.content && featured.content.length > 0 && (
              <ul className="space-y-2 pt-3 border-t border-border">
                {featured.content.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-foreground-muted">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-2" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="lg:col-span-4 p-6 sm:p-8 bg-background-soft border-t lg:border-t-0 lg:border-l border-border flex flex-col justify-between gap-6">
            {featured.author && (
              <div className="flex items-center gap-3">
                <div className="relative w-9 h-9 rounded-full overflow-hidden border border-border bg-surface shrink-0">
                  <Image
                    src={avatarError ? '/brand/m31a-logo.svg' : (featured.author.avatar || '/brand/m31a-logo.svg')}
                    alt={featured.author.name}
                    width={36}
                    height={36}
                    unoptimized
                    className="h-full w-full object-cover"
                    onError={() => setAvatarError(true)}
                  />
                </div>
                <div className="text-xs">
                  <div className="font-medium text-foreground">{featured.author.name}</div>
                  <div className="text-foreground-subtle">{featured.author.role}</div>
                </div>
              </div>
            )}

            {featured.action && (
              <Button
                href={featured.action.href}
                variant="accent"
                size="md"
                icon={ArrowRight}
                iconPosition="right"
                className="w-fit"
              >
                {featured.action.label}
              </Button>
            )}
          </div>
        </div>
        </Reveal>
      )}

      {/* Category Filter */}
      <div className="flex flex-wrap items-center gap-2 border-b border-border pb-4">
        <span className="text-xs font-mono text-foreground-subtle mr-1">Filter:</span>
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          const Icon = CATEGORY_ICONS[cat];
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              aria-pressed={isActive}
              className={`inline-flex items-center gap-1.5 px-3 h-8 rounded-[6px] text-xs font-medium transition-colors cursor-pointer ${
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-surface border border-border text-foreground-muted hover:text-foreground hover:border-border-strong'
              }`}
            >
              {Icon && <Icon className="w-3.5 h-3.5" strokeWidth={1.5} />}
              <span>{cat}</span>
              <span className="opacity-70 text-xs font-mono tabular-nums">
                {cat === 'All' ? announcements.length : announcements.filter((a) => a.category === cat).length}
              </span>
            </button>
          );
        })}
      </div>

      {/* Exposed 2-Column Dispatch Ledger */}
      <div className="ticked border border-border rounded-large overflow-hidden grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border bg-surface">
        {filtered.map((item, idx) => {
          const Icon = CATEGORY_ICONS[item.category] || Tag;
          return (
            <article
              key={item.id}
              className={`p-6 flex flex-col justify-between gap-5 ${idx >= 2 ? 'border-t border-border' : ''}`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="accent" size="sm" icon={Icon}>
                    {item.category}
                  </Badge>

                  <span className="text-xs text-foreground-subtle font-mono flex items-center gap-1.5 tabular-nums">
                    <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>{new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-medium text-foreground leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-foreground-muted leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                {item.content && item.content.length > 0 && (
                  <div className="pt-3 border-t border-border space-y-1.5">
                    {item.content.map((c, i) => (
                      <div key={i} className="text-xs text-foreground-muted flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-border-strong mt-1.5 shrink-0" />
                        <span className="line-clamp-2">{c}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-border flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-2 text-xs font-mono text-foreground-subtle">
                  {(item.tags || []).slice(0, 3).map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                {item.action && (
                  item.action.href.startsWith('http') ? (
                    <a
                      href={item.action.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-accent hover:underline inline-flex items-center gap-1"
                    >
                      <span>{item.action.label}</span>
                      <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </a>
                  ) : (
                    <Link
                      href={item.action.href}
                      className="text-xs font-medium text-accent hover:underline inline-flex items-center gap-1"
                    >
                      <span>{item.action.label}</span>
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </Link>
                  )
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
