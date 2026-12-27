import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import PageHeader from '@/components/ui/PageHeader';
import AnnouncementsList from '@/components/announcements/AnnouncementsList';
import JsonLd from '@/components/seo/JsonLd';
import announcementsData from '@/announcements.json';
import { createPageMetadata, getBreadcrumbStructuredData } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Announcements & Dispatches',
  description:
    'Official M31A release announcements, Engineering Workspace and Impact updates, cross-platform packaging news, and security advisories.',
  path: '/announcements',
});

const breadcrumbData = getBreadcrumbStructuredData([
  { name: 'Home', href: '/' },
  { name: 'Announcements', href: '/announcements' },
]);

export default function AnnouncementsPage() {
  return (
    <div className="w-full bg-background">
      <JsonLd data={breadcrumbData} />
      <PageHeader
        eyebrow="Official Dispatches"
        title="Announcements & dispatches"
        description="Release milestones, Engineering Workspace and M31A Impact updates, multi-provider routing, packaging, and security guidance."
        badges={
          <Badge variant="accent" size="sm" className="tabular-nums">
            {announcementsData.length} dispatches
          </Badge>
        }
      />

      <div className="py-12 md:py-16">
        <Container size="default">
          <AnnouncementsList announcements={announcementsData} />
        </Container>
      </div>
    </div>
  );
}
