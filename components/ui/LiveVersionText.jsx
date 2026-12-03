'use client';

import { useLiveMetrics } from '@/components/providers/LiveMetricsProvider';

/**
 * Renders the live M31A version inline inside Server Components.
 */
export default function LiveVersionText({ prefix = '', suffix = '' }) {
  const { version } = useLiveMetrics();
  return <>{`${prefix}${version}${suffix}`}</>;
}
