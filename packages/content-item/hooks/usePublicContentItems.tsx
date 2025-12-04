import { UseQueryResult, useQueries } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { useMemo } from 'react';
import type {
  ContentItem,
  ContentItemByPublicKey,
  ContentItemPublicKey
} from '#/packages/content-item/types/ContentItem';
import httpClient from '#/src/libs/api/backendHttpClient';
import {
  getContentItemByPublicKeyQueryKey,
  getContentItemByPublicKeyQueryUrl,
  isPublicKeyValid
} from '../queries/useContentItemByPublicKeyQuery';

export const usePublicContentItemsQuery = (
  publicChildren?: ContentItemPublicKey[]
): UseQueryResult<ContentItemByPublicKey>[] => {
  const queries = (publicChildren || []).map((id) => ({
    queryKey: getContentItemByPublicKeyQueryKey(id),
    queryFn: () => httpClient.get<ContentItemByPublicKey>(getContentItemByPublicKeyQueryUrl(id)),
    enabled: isPublicKeyValid(id),
    retry: (failureCount: number, error: AxiosError) => {
      if (error.response?.status === 404) return false;
      return failureCount < 3;
    }
  }));

  const queryResults = useQueries({ queries });

  return queryResults;
};

export const usePublicContentItems = (
  publicItem: ContentItemByPublicKey['item'],
  publicChildren?: ContentItemPublicKey[]
) => {
  const queryResults = usePublicContentItemsQuery(publicChildren);

  const data = useMemo(
    () =>
      queryResults
        .map((result, idx) => {
          return {
            id: 'temp' + idx,
            publicKey: 'temp' + idx,
            ...result.data?.item,
            isLoading: result.isLoading,
            temp: !result?.data?.item.publicKey
          };
        })
        .sort((a, b) =>
          publicItem?.children.indexOf(a.id) > publicItem?.children.indexOf(b.id) ? 1 : -1
        )
        .filter((it) => Boolean(it?.publicKey)) as ContentItem[],
    [queryResults, publicItem?.children]
  );

  return data;
};
