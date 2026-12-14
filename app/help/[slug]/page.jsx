import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Calendar } from 'lucide-react';
import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import PageHeader from '@/components/ui/PageHeader';
import JsonLd from '@/components/seo/JsonLd';
import { getHelpArticleBySlug, getHelpArticles } from '@/lib/help';
import { createPageMetadata, getBreadcrumbStructuredData } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

export const dynamicParams = false;

export function generateStaticParams() {
  return getHelpArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = getHelpArticleBySlug(slug);
  if (!article) return {};

  return createPageMetadata({
    title: article.seoTitle,
    description: article.description,
    path: `/help/${article.slug}`,
    type: 'article',
    keywords: [article.category, 'M31A', 'M31A help', 'terminal AI coding agent'],
  });
}

export default async function HelpArticlePage({ params }) {
  const { slug } = await params;
  const article = getHelpArticleBySlug(slug);
  if (!article) notFound();

  const breadcrumbData = getBreadcrumbStructuredData([
    { name: 'Home', href: '/' },
    { name: 'Help & Guides', href: '/help' },
    { name: article.seoTitle, href: `/help/${article.slug}` },
  ]);

  const articleData = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.question,
    description: article.description,
    datePublished: article.date,
    dateModified: article.updated,
    image: [`${siteConfig.url}/opengraph-image`],
    author: {
      '@type': 'Person',
      name: siteConfig.author.name,
      url: siteConfig.author.url,
    },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.author.organization,
      url: siteConfig.url,
      logo: {
        '@type': 'ImageObject',
        url: `${siteConfig.url}/brand/m31a-logo.svg`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${siteConfig.url}/help/${article.slug}`,
    },
  };

  const faqData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: article.faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return (
    <div className="w-full bg-background">
      <JsonLd data={breadcrumbData} />
      <JsonLd data={articleData} />
      <JsonLd data={faqData} />

      <PageHeader
        eyebrow={`Help Guide · ${article.category}`}
        title={article.question}
        description={article.directAnswer}
        badges={
          <>
            <Badge variant="accent" size="sm">{article.category}</Badge>
            <Badge variant="default" size="sm">
              <Calendar className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
              <time dateTime={article.updated}>Updated {article.updated}</time>
            </Badge>
          </>
        }
        actions={
          <Link href={article.relatedPage.href} className="btn btn-accent btn-md">
            {article.relatedPage.label}
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          </Link>
        }
      />

      <div className="py-12 md:py-16">
        <Container size="default">
          <div className="mx-auto max-w-4xl space-y-10">
            <nav aria-label="Breadcrumb" className="font-mono text-xs text-foreground-subtle">
              <Link href="/help" className="inline-flex items-center gap-1.5 text-accent hover:underline">
                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                Back to all help guides
              </Link>
            </nav>

            <div className="space-y-8">
              {article.sections.map((section) => (
                <section key={section.heading} className="space-y-3 border-b border-border pb-8">
                  <h2 className="font-display text-xl font-medium text-foreground sm:text-2xl">
                    {section.heading}
                  </h2>
                  {section.body.map((paragraph, index) => (
                    <p key={index} className="text-sm leading-relaxed text-foreground-muted sm:text-base">
                      {paragraph}
                    </p>
                  ))}
                </section>
              ))}
            </div>

            <section className="space-y-4 rounded-large border border-border bg-surface p-6 sm:p-8" aria-label="Frequently asked questions">
              <h2 className="font-display text-xl font-medium text-foreground">
                Quick FAQ
              </h2>
              <div className="divide-y divide-border">
                {article.faqs.map((faq) => (
                  <div key={faq.q} className="py-4 first:pt-1 last:pb-1">
                    <h3 className="text-sm font-medium text-foreground sm:text-base">{faq.q}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-foreground-muted">{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-large border border-border bg-background-soft p-6">
              <div>
                <div className="font-mono text-[11px] text-accent">Next step</div>
                <div className="mt-1 text-base font-medium text-foreground">
                  {article.relatedPage.label}
                </div>
              </div>
              <Link href={article.relatedPage.href} className="btn btn-accent btn-md">
                Continue
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
}
