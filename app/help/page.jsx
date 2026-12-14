import Link from 'next/link';
import { ArrowRight, BookOpen, Calendar } from 'lucide-react';
import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import PageHeader from '@/components/ui/PageHeader';
import JsonLd from '@/components/seo/JsonLd';
import { getHelpArticles } from '@/lib/help';
import { createPageMetadata, getBreadcrumbStructuredData } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

export const metadata = createPageMetadata({
  title: 'M31A Help & Buying Guides',
  description:
    'Direct answers on M31A pricing ($0 MIT), choosing an installer, setup time, included tools, supported platforms, and agent comparisons.',
  path: '/help',
  keywords: ['M31A help', 'M31A pricing', 'M31A installation comparison', 'terminal AI coding agent FAQ'],
});

export default function HelpIndexPage() {
  const articles = getHelpArticles();

  const breadcrumbData = getBreadcrumbStructuredData([
    { name: 'Home', href: '/' },
    { name: 'Help & Guides', href: '/help' },
  ]);

  const collectionData = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'M31A Help & Guides',
    description: metadata.description,
    url: `${siteConfig.url}/help`,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: articles.length,
      itemListElement: articles.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: `${siteConfig.url}/help/${item.slug}`,
        name: item.question,
      })),
    },
  };

  return (
    <div className="w-full bg-background">
      <JsonLd data={breadcrumbData} />
      <JsonLd data={collectionData} />

      <PageHeader
        eyebrow="Help & Guides · Plain-English Answers"
        title="M31A help & adoption guides"
        description="Clear, factual answers before you install M31A: licensing and provider costs, choosing an installer, setup flow, included runtime features, compatibility, and comparisons."
        badges={
          <>
            <Badge variant="accent" size="sm">{articles.length} guides</Badge>
            <Badge variant="default" size="sm">MIT · $0 software</Badge>
          </>
        }
      />

      <div className="py-12 md:py-16">
        <Container size="default">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {articles.map((article, idx) => (
              <article
                key={article.slug}
                className="ticked flex flex-col justify-between gap-5 rounded-large border border-border bg-surface p-6 transition-colors hover:border-border-strong"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="accent" size="sm" icon={BookOpen}>
                      {article.category}
                    </Badge>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tabular-nums text-foreground-subtle">
                      <Calendar className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
                      <time dateTime={article.updated}>{article.updated}</time>
                    </span>
                  </div>

                  <h2 className="font-display text-lg font-medium leading-snug text-foreground sm:text-xl">
                    <Link href={`/help/${article.slug}`} className="transition-colors hover:text-accent">
                      {String(idx + 1).padStart(2, '0')} · {article.question}
                    </Link>
                  </h2>

                  <p className="text-sm leading-relaxed text-foreground-muted">
                    {article.directAnswer}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                  <Link
                    href={`/help/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:underline"
                  >
                    Read full answer
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                  <Link
                    href={article.relatedPage.href}
                    className="font-mono text-[11px] text-foreground-subtle hover:text-foreground"
                  >
                    {article.relatedPage.href}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </div>
    </div>
  );
}
