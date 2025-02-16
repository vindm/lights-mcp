import type { DefaultError, QueryClient } from '@tanstack/react-query';
import {
  SubscriberQueryKey,
  getSubscriberQueryKey,
  getSubscriberQueryUrl
} from '#/packages/subscription/queries/useSubscriberQuery';
import { Subscriber } from '#/packages/subscription/types/Checkout';
import { serverFetch } from '#/src/api/serverFetch';
import { getSessionWorkspaceId } from '#/src/api/session/workspace';

export async function getSessionSubscription(queryClient: QueryClient) {
  const workspaceId = await getSessionWorkspaceId();

  let res: any[];

  try {
    // fetchQuery throws errors (as opposed to prefetchQuery, which does not)
    res = await Promise.all([
      workspaceId &&
        // subscription data
        queryClient.fetchQuery<Subscriber, DefaultError, Subscriber, SubscriberQueryKey>({
          queryKey: getSubscriberQueryKey(workspaceId),
          queryFn: ({ queryKey }) => serverFetch(getSubscriberQueryUrl(queryKey[1]))
        })
    ]);
  } catch (e) {
    console.error('[ERROR] Failed to fetch server session data', e);
    res = [];
  }

  const [sessionSubscription] = res as [Subscriber | null | undefined];

  return sessionSubscription;
}
