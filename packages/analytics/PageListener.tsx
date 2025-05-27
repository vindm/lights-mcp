'use client';
import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import { AnalyticsClient } from '#/packages/analytics/types';

export function AnalyticsPageListener(props: {
  analytics: AnalyticsClient;
  workspaceId: string | null;
}) {
  const { analytics, workspaceId } = props;

  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    analytics?.page('Superads app', 'Page', {
      $groupId: workspaceId
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [analytics, workspaceId, pathname, searchParams]);

  return null;
}
