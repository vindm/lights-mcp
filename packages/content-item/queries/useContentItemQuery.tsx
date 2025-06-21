import { UseQueryResult, useQuery, useQueryClient } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import { getContentItemsQueryKey } from '#/packages/content-item/queries/useContentItemsQuery';
import type { ContentItem } from '#/packages/content-item/types/ContentItem';
import { Workspace } from '#/packages/workspace/types/Workspace';
import httpClient from '#/src/libs/api/backendHttpClient';
import { defaultAxiosRetry } from '#/src/libs/axios/defaultAxiosRetry';
import { useSessionWorkspaceId } from '#/src/libs/session/workspace/useWorkspace';

export type ContentItemQueryKey = [string, ContentItem['id'] | undefined];
export const getContentItemQueryKey = (id?: ContentItem['id']): ContentItemQueryKey => [
  'getContentItem',
  id
];

export const getContentItemQueryUrl = (id?: ContentItem['id']) => `/content-item/${id}`;

export function useContentItemQuery(
  id?: ContentItem['id'],
  fallbackWorkspaceId?: Workspace['id']
): UseQueryResult<ContentItem> {
  const queryClient = useQueryClient();
  const workspaceId = useSessionWorkspaceId() || fallbackWorkspaceId || '';

  const initialData = workspaceId
    ? (queryClient.getQueryData(getContentItemsQueryKey(workspaceId)) as ContentItem[])?.find(
        (item) => item.id === id
      )
    : undefined;

  return useQuery<ContentItem, AxiosError, ContentItem, ContentItemQueryKey>({
    queryKey: getContentItemQueryKey(id),
    queryFn: async ({ queryKey }) => {
      if (queryKey[1] === 'draft') {
        return Promise.resolve({
          id: 'draft',
          name: 'Draft',
          description: 'Draft',
          createdAt: Number(new Date().toISOString()),
          updatedAt: Number(new Date().toISOString()),
          deletedAt: null,
          children: [],
          workspaceId,
          specs: {},
          isRoot: false,
          isFolder: false,
          parentId: null,
          type: 'BREAKDOWN_REPORT',
          published: false,
          publicKey: null,
          isDraft: true
        });
      }

      const data = await httpClient.get(getContentItemQueryUrl(queryKey[1]));

      return data;
    },
    enabled: Boolean(id),
    retry: defaultAxiosRetry,
    initialData
  });
}
