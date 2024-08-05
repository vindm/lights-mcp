import { UseQueryResult, useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import httpClient from '#/src/api/backendHttpClient';
import type { ContentItemByPublicKey, ContentItemPublicKey } from '#/src/types/ContentItem';

export type ContentItemByPublicKeyQueryKey = [string, ContentItemPublicKey | undefined];

export const getContentItemByPublicKeyQueryKey = (
  id?: ContentItemPublicKey
): ContentItemByPublicKeyQueryKey => ['contentItemByKey', id];

export const getContentItemByPublicKeyQueryUrl = (id?: ContentItemPublicKey) =>
  `/content-item/public-key/${id}`;

export const useContentItemByPublicKeyQuery = (
  key?: ContentItemPublicKey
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
    enabled: Boolean(key),
    retry: (failureCount: number, error: AxiosError) => {
      if (error.response?.status === 404) return false;
      return failureCount < 3;
    }
  });
};
