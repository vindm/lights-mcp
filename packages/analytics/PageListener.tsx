'use client';
import mixpanel from 'mixpanel-browser';
import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import { AnalyticsClient } from '#/packages/analytics/types';

export function AnalyticsPageListener(props: { analytics: AnalyticsClient; workspaceId?: string }) {
  const { analytics, workspaceId } = props;

  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    analytics?.page('Superads app', 'Page', {
      $groupId: workspaceId,
      $group_id: workspaceId
    });
    mixpanel.track_pageview({
      page: 'Superads Page View'
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [analytics, workspaceId, pathname, searchParams]);

  return null;
}
