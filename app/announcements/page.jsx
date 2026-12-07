import Container from '@/components/ui/Container';
import AnnouncementsList from '@/components/announcements/AnnouncementsList';
import announcementsData from '@/announcements.json';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Announcements & Dispatches',
  description:
    'Official news, release milestones, security guidance, and ecosystem updates for M31A.',
  path: '/announcements',
});

export default function AnnouncementsPage() {
  return (
    <div className="w-full bg-background py-12 md:py-16">
      <Container size="default">
        <div className="max-w-3xl mb-10 md:mb-12">
          <p className="text-xs font-mono text-foreground-subtle mb-3">
            Official Dispatches
          </p>
          <h1 className="font-display font-medium text-foreground text-balance">
            Announcements &amp; dispatches
          </h1>
          <p className="mt-4 text-base text-foreground-muted leading-relaxed text-pretty">
            Release milestones, M31A Impact and History V2 updates, multi-provider support, and security guidance.
          </p>
        </div>

        <AnnouncementsList announcements={announcementsData} />
      </Container>
    </div>
  );
}
