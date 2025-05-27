import { DefaultError, QueryClient } from '@tanstack/react-query';
import {
  ContentItemsQueryKey,
  getContentItemsQueryKey,
  getContentItemsQueryUrl
} from '#/packages/content-item/queries/useContentItemsQuery';
import { ContentItem } from '#/packages/content-item/types/ContentItem';
import { serverFetch } from '#/src/libs/api/serverFetch';
import { getQueryClient } from '#/src/libs/queryClient/getQueryClient';
import { getSessionWorkspaceId } from './workspace/workspaceId';

export async function getContentItems(
  queryClient?: QueryClient,
  opts?: {
    prefetch: boolean;
    mandatory?: boolean;
  }
) {
  queryClient || (queryClient = getQueryClient());
  const { mandatory = false, prefetch } = opts || {};
  const workspaceId = await getSessionWorkspaceId();

  if (!workspaceId) {
    return null;
  }

  try {
    if (prefetch) {
      return queryClient.prefetchQuery<
        ContentItem[],
        DefaultError,
        ContentItem[],
        ContentItemsQueryKey
      >({
        queryKey: getContentItemsQueryKey(workspaceId),
        queryFn: ({ queryKey }) => serverFetch(getContentItemsQueryUrl(queryKey[1])),
        retry: 3
      });
    }
    return queryClient.fetchQuery<ContentItem[], DefaultError, ContentItem[], ContentItemsQueryKey>(
      {
        queryKey: getContentItemsQueryKey(workspaceId),
        queryFn: ({ queryKey }) => serverFetch(getContentItemsQueryUrl(queryKey[1])),
        retry: 3
      }
    );
  } catch (e) {
    // eslint-disable-next-line no-console
    console.error('[ERROR] Failed to fetch server session data', e);

    if (mandatory) {
      throw e;
    }

    return;
  }
}
