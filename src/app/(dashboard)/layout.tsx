import { HydrationBoundary, dehydrate } from '@tanstack/react-query';
import React from 'react';
import { ContentItemActionsProvider } from '#/packages/content-item/components/ContentItemActionsProvider';
import { getQueryClient } from '#/src/libs/queryClient/getQueryClient';
import { getContentItems } from '#/src/libs/session/contentItems';
import { WithAnalyticsProvider } from '#/src/libs/session/enhancers/WithAnalyticsProvider';
import { WithFlagProvider } from '#/src/libs/session/enhancers/WithFlagProvider';
import { WithQueryClientProvider } from '#/src/libs/session/enhancers/WithQueryClientProvider';
import { WithToastProvider } from '#/src/libs/session/enhancers/WithToastProvider';
import { WithUserProvider } from '#/src/libs/session/enhancers/WithUserProvider';
import { WithWorkspaceProvider } from '#/src/libs/session/enhancers/WithWorkspaceProvider';
import { getSessionSubscription } from '#/src/libs/session/subscription';
import { fetchSessionUser } from '#/src/libs/session/user/fetchSessionUser';
import { getSessionWorkspaceId } from '#/src/libs/session/workspace/workspaceId';
import { compose } from '#/src/utils/enhance';

interface LayoutProps {
  children: React.ReactNode;
  settings?: React.ReactNode;
}

export const dynamic = 'force-dynamic';

const DashboardLayout = async (props: LayoutProps) => {
  const queryClient = getQueryClient();
  const sessionWorkspaceId = await getSessionWorkspaceId();

  await Promise.all(
    [
      fetchSessionUser(queryClient, { mandatory: true }),
      sessionWorkspaceId && getSessionSubscription(queryClient, { mandatory: true }),
      sessionWorkspaceId && getContentItems(queryClient, { prefetch: true, mandatory: true })
    ].filter(Boolean)
  );

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ContentItemActionsProvider>
        {props.children}
        {props.settings}
      </ContentItemActionsProvider>
    </HydrationBoundary>
  );
};

const ComposedDashboardLayout = compose(
  WithUserProvider,
  WithQueryClientProvider,
  WithAnalyticsProvider,
  WithWorkspaceProvider,
  WithFlagProvider,
  WithToastProvider
)(DashboardLayout);

export default ComposedDashboardLayout;
