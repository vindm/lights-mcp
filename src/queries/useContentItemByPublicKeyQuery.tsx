import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import type { ContentItem, ContentItemByPublicKey } from '#/src/types/ContentItem';
import httpClient from '#/src/api/backendHttpClient';

export type ContentItemByPublicKeyQueryKey = [string, ContentItem['id'] | undefined];

export const getContentItemByPublicKeyQueryKey = (
  id?: ContentItem['id']
): ContentItemByPublicKeyQueryKey => ['contentItemByKey', id];

export const getContentItemByPublicKeyQueryUrl = (id?: ContentItem['id']) =>
  `/content-item/public-key/${id}`;

export const useContentItemByPublicKeyQuery = (
  key: ContentItem['id']
): UseQueryResult<ContentItemByPublicKey> => {
  return useQuery<
    ContentItemByPublicKey,
    AxiosError,
    ContentItemByPublicKey,
    ContentItemByPublicKeyQueryKey
  >({
    queryKey: getContentItemByPublicKeyQueryKey(key),
    queryFn: ({ queryKey }) =>
      httpClient.get<ContentItemByPublicKey>(getContentItemByPublicKeyQueryUrl(queryKey[1])),
    retry: (failureCount: number, error: AxiosError) => {
      if (error.response?.status === 404) return false;
      return failureCount < 3;
    }
  });
};
