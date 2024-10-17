import { QueryFunction, useInfiniteQuery } from '@tanstack/react-query';
import { usePaginationMetaQuery } from '../components/visualizations/AdBreakdownTable/pagination/usePaginationMetaQuery';
import { AdBreakdownResultQueryKey } from '../queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryKey';
import { DynamicAdBreakdownSpecs } from '../types/AdBreakdownModel';
import { AdBreakdownResult } from '../types/AdBreakdownResult';

export type useAdBreakdownResultInfiniteScrollProps = {
  queryKey: AdBreakdownResultQueryKey;
  queryFn: QueryFunction<AdBreakdownResult, AdBreakdownResultQueryKey, never>;
  initialPageParam?: number;
  isPublic?: boolean;
  enabled?: boolean;
  requestData?: DynamicAdBreakdownSpecs;
};

/**
 * A hook that fetches data in an infinite scroll fashion.
 * @param queryKey - The query key.
 * @param queryFn - The query function.
 * @param initialPageParam - The initial page parameter.
 * @param isPublic - Whether the query is public.
 * @param enabled - Whether the query is enabled.
 * @param requestData - The request data.
 */
export const useAdBreakdownResultInfiniteScroll = (
  props: useAdBreakdownResultInfiniteScrollProps
) => {
  const { queryKey, queryFn, initialPageParam = 0, isPublic, enabled, requestData } = props;
  // const isInView = useInView(targetRef);

  const { data: paginationMeta } = usePaginationMetaQuery({
    isPublic,
    enabled,
    requestData,
    reportId: queryKey[1] as string
  });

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
  } = useInfiniteQuery({
    queryKey,
    queryFn,
    // @ts-expect-error number is not never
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
    paginationMeta,
    handleGetNextPageParam
  };
};
