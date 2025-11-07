import { HydrationBoundary, dehydrate } from '@tanstack/react-query';
import React from 'react';
import { ContentItemActionsProvider } from '#/packages/content-item/components/ContentItemActionsProvider';
import { fetchMetricPresets } from '#/packages/metrics-presets/queries/fetchMetricPresets';
import { getQueryClient } from '#/src/libs/queryClient/getQueryClient';
import { getContentItems } from '#/src/libs/session/contentItems';
import { WithAnalyticsProvider } from '#/src/libs/session/enhancers/WithAnalyticsProvider';
import { WithFlagProvider } from '#/src/libs/session/enhancers/WithFlagProvider';
import { WithNavigationDefender } from '#/src/libs/session/enhancers/WithNavigationDefender';
import { WithQueryClientProvider } from '#/src/libs/session/enhancers/WithQueryClientProvider';
import { WithToastProvider } from '#/src/libs/session/enhancers/WithToastProvider';
import { WithUserProvider } from '#/src/libs/session/enhancers/WithUserProvider';
import { WithWorkspaceProvider } from '#/src/libs/session/enhancers/WithWorkspaceProvider';
import { getSessionSubscription } from '#/src/libs/session/subscription';
import { fetchSessionUser } from '#/src/libs/session/user/fetchSessionUser';
import { UserPreferencesProvider } from '#/src/libs/session/user/UserPreferencesProvider';
import { getWorkspaceLatestSelectedAdsAccountIds } from '#/src/libs/session/workspace/workspaceLatestSelectedAdsAccountId';
import { compose } from '#/src/utils/enhance';

interface LayoutProps {
  children: React.ReactNode;
  settings?: React.ReactNode;
}

export const dynamic = 'force-dynamic';

const DashboardLayout = async (props: LayoutProps) => {
  const queryClient = getQueryClient();

  await Promise.all(
    [
      fetchSessionUser(queryClient, { mandatory: true }),
      getSessionSubscription(queryClient, { mandatory: true }),
      getContentItems(queryClient, { prefetch: true, mandatory: true }),
      fetchMetricPresets(queryClient)
    ].filter(Boolean)
  );

  const latestSelectedAdsAccountIds = await getWorkspaceLatestSelectedAdsAccountIds();

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <UserPreferencesProvider latestSelectedAdsAccountIds={latestSelectedAdsAccountIds || []}>
        <ContentItemActionsProvider>
          {props.children}
          {props.settings}
        </ContentItemActionsProvider>
      </UserPreferencesProvider>
    </HydrationBoundary>
  );
};

const ComposedDashboardLayout = compose(
  WithNavigationDefender,
  WithUserProvider,
  WithQueryClientProvider,
  WithAnalyticsProvider,
  WithWorkspaceProvider,
  WithFlagProvider,
  WithToastProvider
)(DashboardLayout);

export default ComposedDashboardLayout;
