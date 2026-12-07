import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import PageHeader from '@/components/ui/PageHeader';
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
    <div className="w-full bg-background">
      <PageHeader
        eyebrow="M31A / Engineering Journal"
        title="Notes from the workbench"
        description="Engineering decisions, technical investigations, product releases, and lessons from building an open-source coding agent."
        badges={
          <>
            <Badge variant="accent" size="sm" className="tabular-nums">
              {posts.length} published {posts.length === 1 ? 'article' : 'articles'}
            </Badge>
            <a href="/feed.xml" className="badge badge-sm hover:border-border-strong">
              RSS feed
            </a>
          </>
        }
      />

      <div className="py-12 md:py-16">
        <Container size="default">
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
    </div>
  );
}
