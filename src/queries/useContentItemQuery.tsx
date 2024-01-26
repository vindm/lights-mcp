import type { AxiosError } from 'axios';
import { useQuery, UseQueryResult } from '@tanstack/react-query';
import type { ContentItem } from '#/src/types/ContentItem';
import { defaultAxiosRetry } from '#/src/utils/defaultAxiosRetry';
import httpClient from '#/src/api/backendHttpClient';

export const getContentItemQueryKey = (id?: string) => ['getContentItem', id];

export const getContentItemQueryUrl = (id?: string) => `/content-item/${id}`;

export function useContentItemQuery(id?: string): UseQueryResult<ContentItem> {
  return useQuery({
    queryKey: getContentItemQueryKey(id),
    queryFn: () => httpClient.get(getContentItemQueryUrl(id)),
    enabled: Boolean(id),
    retry: defaultAxiosRetry
  });
}

export const getContentItemByPublicKeyQueryKey = (id?: string) => ['contentItemByKey', id];

export const getContentItemByPublicKeyQueryUrl = (id?: string) => `/content-item/public-key/${id}`;

export const useContentItemByPublicKeyQuery = (
  key: string | undefined
): UseQueryResult<ContentItem> => {
  return useQuery({
    queryKey: getContentItemByPublicKeyQueryKey(key),
    queryFn: () => httpClient.get<ContentItem>(getContentItemByPublicKeyQueryUrl(key)),
    retry: (failureCount: number, error: AxiosError) => {
      if (error.response?.status === 404) return false;
      return failureCount < 3;
    }
  });
};
