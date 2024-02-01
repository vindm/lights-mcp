import type { AxiosError } from 'axios';
import { useQuery, UseQueryResult } from '@tanstack/react-query';
import httpClient from '#/src/api/backendHttpClient';
import { defaultAxiosRetry } from '#/src/utils/defaultAxiosRetry';
import type { ContentItem } from '#/src/types/ContentItem';

export type ContentItemQueryKey = [string, ContentItem['id'] | undefined];
export const getContentItemQueryKey = (id?: ContentItem['id']): ContentItemQueryKey => [
  'getContentItem',
  id
];

export const getContentItemQueryUrl = (id?: ContentItem['id']) => `/content-item/${id}`;

export function useContentItemQuery(id?: ContentItem['id']): UseQueryResult<ContentItem> {
  return useQuery<ContentItem, AxiosError, ContentItem, ContentItemQueryKey>({
    queryKey: getContentItemQueryKey(id),
    queryFn: ({ queryKey }) => httpClient.get(getContentItemQueryUrl(queryKey[1])),
    enabled: Boolean(id),
    retry: defaultAxiosRetry
  });
}
