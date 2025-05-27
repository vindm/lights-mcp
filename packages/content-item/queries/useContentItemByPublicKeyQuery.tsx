import { UseQueryResult, useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import type {
  ContentItemByPublicKey,
  ContentItemPublicKey
} from '#/packages/content-item/types/ContentItem';
import httpClient from '#/src/libs/api/backendHttpClient';

export type ContentItemByPublicKeyQueryKey = [string, ContentItemPublicKey | undefined | null];

export const getContentItemByPublicKeyQueryKey = (
  id?: ContentItemPublicKey | null
): ContentItemByPublicKeyQueryKey => ['contentItemByKey', id];

export const getContentItemByPublicKeyQueryUrl = (id?: ContentItemPublicKey | null) =>
  `/content-item/public-key/${id}`;

export const useContentItemByPublicKeyQuery = (
  key?: ContentItemPublicKey | null,
  publicMode = true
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
    enabled: publicMode && Boolean(key),
    retry: (failureCount: number, error: AxiosError) => {
      if (error.response?.status === 404) return false;
      return failureCount < 3;
    }
  });
};
