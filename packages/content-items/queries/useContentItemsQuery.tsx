import { UseQueryResult, useQuery } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import type { ContentItem } from '#/packages/content-items/types/ContentItem';
import httpClient from '#/src/api/backendHttpClient';
import type { Workspace } from '#/src/types/Workspace';

export type ContentItemsQueryKey = [string, Workspace['id'] | undefined];

export const getContentItemsQueryKey = (workspaceId?: string): ContentItemsQueryKey => [
  'contentItems',
  workspaceId
];
export const getContentItemsQueryUrl = (workspaceId?: string) =>
  `/content-item?workspaceId=${workspaceId}`;

export const useContentItemsQuery = (
  workspaceId?: string,
  opts?: { enabled?: boolean }
): UseQueryResult<ContentItem[]> => {
  return useQuery<ContentItem[], AxiosError, ContentItem[], ContentItemsQueryKey>({
    queryKey: getContentItemsQueryKey(workspaceId),
    queryFn: ({ queryKey }) => httpClient.get(getContentItemsQueryUrl(queryKey[1])),
    enabled: Boolean(workspaceId),
    ...opts
  });
};
