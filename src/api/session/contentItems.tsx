import { DefaultError, QueryClient } from '@tanstack/react-query';
import {
  ContentItemsQueryKey,
  getContentItemsQueryKey,
  getContentItemsQueryUrl
} from '#/packages/content-items/queries/useContentItemsQuery';
import { ContentItem } from '#/packages/content-items/types/ContentItem';
import { getQueryClient } from '#/src/utils/getQueryClient';
import { getSessionWorkspaceId } from './workspace';
import { serverFetch } from '../serverFetch';

export async function getContentItems(
  queryClient?: QueryClient,
  opts?: {
    prefetch: boolean;
  }
) {
  queryClient || (queryClient = getQueryClient());
  const workspaceId = await getSessionWorkspaceId();
  const method = opts?.prefetch ? 'prefetch' : 'fetch';

  try {
    await Promise.all([
      queryClient.fetchQuery<ContentItem[], DefaultError, ContentItem[], ContentItemsQueryKey>({
        queryKey: getContentItemsQueryKey(workspaceId),
        queryFn: ({ queryKey }) => serverFetch(getContentItemsQueryUrl(queryKey[1]))
      })
    ]);
  } catch (e) {
    console.error('[ERROR] Failed to fetch server session data', e);

    return;
  }
}
