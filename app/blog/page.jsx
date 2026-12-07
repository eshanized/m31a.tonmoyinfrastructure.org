import Container from '@/components/ui/Container';
import BlogIndex from '@/components/blog/BlogIndex';
import { getPosts } from '@/lib/blog';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'M31A Engineering Journal',
  description: 'Technical articles, engineering notes, release deep-dives, and research from the people building M31A.',
  path: '/blog',
});

export default function BlogPage() {
  const posts = getPosts().map(({ content, draft, wordCount, ...post }) => post);

  return (
    <div className="w-full bg-background py-12 md:py-16">
      <Container size="default">
        <div className="max-w-3xl mb-10 md:mb-14">
          <p className="blog-eyebrow">M31A / Engineering Journal</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-foreground text-balance">
            Notes from the workbench.
          </h1>
          <p className="mt-5 text-sm sm:text-base text-foreground-muted leading-relaxed max-w-2xl">
            Engineering decisions, technical investigations, product releases, and lessons from building an open-source coding agent. Written by the people working on M31A.
          </p>
          <div className="flex flex-wrap items-center gap-4 mt-6 text-xs text-foreground-subtle">
            <span>{posts.length} published {posts.length === 1 ? 'article' : 'articles'}</span>
            <span>·</span>
            <a href="/feed.xml" className="text-accent hover:underline">RSS feed</a>
          </div>
        </div>
        {posts.length > 0 ? (
          <BlogIndex posts={posts} />
        ) : (
          <div className="blog-empty">
            <p className="font-medium text-foreground">The journal is being prepared.</p>
            <p className="text-sm text-foreground-muted">Published articles will appear here.</p>
          </div>
        )}
      </Container>
    </div>
  );
}
