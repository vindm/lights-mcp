import { InfiniteData, useInfiniteQuery } from '@tanstack/react-query';
import { useState } from 'react';
import httpClient from '../api/backendHttpClient';
import { PaginationMeta } from '../components/visualizations/AdBreakdownTable/pagination/usePaginationMetaQuery';
import { AdBreakdownResultQueryKey } from '../queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryKey';
import { DynamicAdBreakdownSpecs } from '../types/AdBreakdownModel';
import { DataAnswer } from '../types/DataAnswer';

export type useAdBreakdownResultInfiniteScrollProps = {
  queryKey: AdBreakdownResultQueryKey;
  initialPageParam?: number;
  isPublic?: boolean;
  enabled?: boolean;
  requestData?: DynamicAdBreakdownSpecs;
};

/**
 * A hook that fetches data in an infinite scroll fashion.
 * @param queryKey - The query key.
 * @param initialPageParam - The initial page parameter.
 * @param isPublic - Whether the query is public.
 * @param enabled - Whether the query is enabled.
 * @param requestData - The request data.
 */
export const useAdBreakdownResultInfiniteScroll = (
  props: useAdBreakdownResultInfiniteScrollProps
) => {
  const { queryKey, initialPageParam = 0 } = props;
  const [paginationMeta, setPaginationMeta] = useState<PaginationMeta>();

  const handleGetNextPageParam = (lastPage: any, pages: any) => {
    return paginationMeta
      ? paginationMeta.maxPage > pages.length
        ? pages.length
        : undefined
      : undefined;
  };

  const {
    data,
    error,
    fetchNextPage,
    hasNextPage,
    isFetching,
    isLoading,
    isFetchingNextPage,
    status
  } = useInfiniteQuery<any, Error, InfiniteData<DataAnswer>, AdBreakdownResultQueryKey>({
    queryKey,
    queryFn: async ({ queryKey, signal, pageParam }) => {
      const payload = {
        ...queryKey[2],
        config: {
          ...queryKey[2]?.config,
          pageNumber: pageParam
        }
      };

      const res = await httpClient.post('/data/answer', payload, { signal });
      if (res?.status === 'NOT_SET') {
        throw new Error('Report is not ready');
      }

      setPaginationMeta(res.paginationMeta);

      return res;
    },

    initialPageParam,
    getNextPageParam: handleGetNextPageParam
  });

  return {
    data,
    error,
    fetchNextPage,
    hasNextPage,
    isFetching,
    isLoading,
    isFetchingNextPage,
    status,
    handleGetNextPageParam
  };
};
