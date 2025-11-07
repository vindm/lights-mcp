import { HydrationBoundary, dehydrate } from '@tanstack/react-query';
import React from 'react';
import { fetchMetricPresets } from '#/packages/metrics-presets/queries/fetchMetricPresets';
import { serverFetch } from '#/src/libs/api/serverFetch';
import { getQueryClient } from '#/src/libs/queryClient/getQueryClient';
import { WithAnalyticsProvider } from '#/src/libs/session/enhancers/WithAnalyticsProvider';
import { WithFlagProvider } from '#/src/libs/session/enhancers/WithFlagProvider';
import { WithQueryClientProvider } from '#/src/libs/session/enhancers/WithQueryClientProvider';
import { WithToastProvider } from '#/src/libs/session/enhancers/WithToastProvider';
import { WithUserProvider } from '#/src/libs/session/enhancers/WithUserProvider';
import { WithWorkspaceProvider } from '#/src/libs/session/enhancers/WithWorkspaceProvider';
import { getSessionSubscription } from '#/src/libs/session/subscription';
import { fetchSessionUser } from '#/src/libs/session/user/fetchSessionUser';
import { UserPreferencesProvider } from '#/src/libs/session/user/UserPreferencesProvider';
import { getSessionWorkspaceId } from '#/src/libs/session/workspace/workspaceId';
import { getWorkspacePreferences } from '#/src/libs/session/workspace/workspacePreferences';
import { compose } from '#/src/utils/enhance';

interface LayoutProps {
  children: React.ReactNode;
}

export const dynamic = 'force-dynamic';

const PAGE_SIZE = 30;

const Layout = async (props: LayoutProps) => {
  const queryClient = getQueryClient();

  const workspaceId = await getSessionWorkspaceId();

  await Promise.all(
    [
      fetchSessionUser(queryClient, { mandatory: true }),
      getSessionSubscription(queryClient, { mandatory: true }),
      queryClient.prefetchInfiniteQuery({
        queryKey: ['global-chats', workspaceId],
        initialPageParam: 0,
        queryFn: ({ pageParam = 0, queryKey }) =>
          serverFetch(
            `/adgen/copilot/chats/workspace/${queryKey[1]}?limit=${PAGE_SIZE}&offset=${pageParam}`
          )
      }),
      fetchMetricPresets(queryClient)
    ].filter(Boolean)
  );

  const prefs = await getWorkspacePreferences();

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <UserPreferencesProvider {...prefs}>{props.children}</UserPreferencesProvider>
    </HydrationBoundary>
  );
};

const ComposedLayout = compose(
  WithUserProvider,
  WithQueryClientProvider,
  WithAnalyticsProvider,
  WithWorkspaceProvider,
  WithFlagProvider,
  WithToastProvider
)(Layout);

export default ComposedLayout;
