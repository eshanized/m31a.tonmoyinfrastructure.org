import { getRepoMetrics } from '@/lib/github';
import { createPageMetadata } from '@/lib/seo';
import CommunityContent from '@/components/community/CommunityContent';

export const metadata = createPageMetadata({
  title: 'Community & Ecosystem',
  description:
    'Join the M31A open-source community: contributing guides, security disclosures, issue tracking, and ecosystem repositories.',
  path: '/community',
});

export default async function CommunityPage() {
  const metrics = await getRepoMetrics();
  return <CommunityContent initialMetrics={metrics} />;
}
