import { getRepoMetrics } from '@/lib/github';
import { createPageMetadata, getBreadcrumbStructuredData } from '@/lib/seo';
import CommunityContent from '@/components/community/CommunityContent';
import JsonLd from '@/components/seo/JsonLd';

export const metadata = createPageMetadata({
  title: 'Community & Open Source',
  description:
    'Join the M31A open-source community: browse the GitHub repository, report issues, join discussions, contribute code, and review security policies.',
  path: '/community',
});

const breadcrumbData = getBreadcrumbStructuredData([
  { name: 'Home', href: '/' },
  { name: 'Community', href: '/community' },
]);

export default async function CommunityPage() {
  const metrics = await getRepoMetrics();
  return (
    <>
      <JsonLd data={breadcrumbData} />
      <CommunityContent initialMetrics={metrics} />
    </>
  );
}
