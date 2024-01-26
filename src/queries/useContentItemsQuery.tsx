import { useQuery, UseQueryResult } from '@tanstack/react-query';
import type { ContentItem } from '#/src/types/ContentItem';
import httpClient from '#/src/api/backendHttpClient';

export const getContentItemsQueryKey = (workspaceId?: string) => ['contentItems', workspaceId];
export const getContentItemsQueryUrl = (workspaceId?: string) =>
  `/content-item?workspaceId=${workspaceId}`;

export const useContentItemsQuery = (
  workspaceId?: string,
  opts?: any
): UseQueryResult<ContentItem[]> => {
  return useQuery<ContentItem[]>({
    queryKey: getContentItemsQueryKey(workspaceId),
    queryFn: () => httpClient.get(getContentItemsQueryUrl(workspaceId)),
    enabled: Boolean(workspaceId),
    ...opts
  });
};
