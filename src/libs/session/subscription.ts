import type { DefaultError, QueryClient } from '@tanstack/react-query';
import {
  SubscriberQueryKey,
  getSubscriberQueryKey,
  getSubscriberQueryUrl,
  selectSubscriber
} from '#/packages/subscription/queries/useSubscriberQuery';
import { Subscriber } from '#/packages/subscription/types/Checkout';
import { serverFetch } from '#/src/libs/api/serverFetch';
import { getSessionWorkspaceId } from '#/src/libs/session/workspace/workspaceId';

export async function getSessionSubscription(queryClient: QueryClient, opts) {
  const { mandatory = false } = opts || {};
  const workspaceId = await getSessionWorkspaceId();

  let res: any[];

  try {
    // fetchQuery throws errors (as opposed to prefetchQuery, which does not)
    res = await Promise.all([
      workspaceId &&
        // subscription data
        queryClient.fetchQuery<Subscriber, DefaultError, Subscriber, SubscriberQueryKey>({
          queryKey: getSubscriberQueryKey(workspaceId),
          queryFn: ({ queryKey }) => serverFetch(getSubscriberQueryUrl(queryKey[1])),
          retry: 3
        })
    ]);
  } catch (e) {
    // eslint-disable-next-line no-console
    console.log('[ERROR] Failed to fetch server session data', e);
    if (mandatory) {
      throw e;
    }
    res = [];
  }

  const [sessionSubscription] = res as [Subscriber | null | undefined];

  return selectSubscriber(sessionSubscription ?? null);
}
