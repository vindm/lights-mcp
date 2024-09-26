import { QueryFunction, useInfiniteQuery } from '@tanstack/react-query';
import { useObserver } from './useObserver';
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
  targetRef: React.MutableRefObject<HTMLElement | null>;
};

/**
 * A hook that fetches data in an infinite scroll fashion.
 * @param queryKey - The query key.
 * @param queryFn - The query function.
 * @param initialPageParam - The initial page parameter.
 * @param isPublic - Whether the query is public.
 * @param enabled - Whether the query is enabled.
 * @param requestData - The request data.
 * @param targetRef - The target element to observe.
 */
export const useAdBreakdownResultInfiniteScroll = (
  props: useAdBreakdownResultInfiniteScrollProps
) => {
  const {
    queryKey,
    queryFn,
    initialPageParam = 0,
    isPublic,
    enabled,
    requestData,
    targetRef
  } = props;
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

  const { data, error, fetchNextPage, hasNextPage, isFetching, isFetchingNextPage, status } =
    useInfiniteQuery({
      queryKey,
      queryFn,
      // @ts-expect-error number is not never
      initialPageParam,
      getNextPageParam: handleGetNextPageParam
    });

  useObserver({
    ref: targetRef,
    onIntersect: !isFetching ? fetchNextPage : undefined,
    enabled
  });

  // TODO: Not working using useInView hook, temporarily using useObserver hook
  // useEffect(() => {
  //   console.log('isInView', isInView);
  //   if (isInView && !isFetching && hasNextPage) {
  //     fetchNextPage();
  //   }
  // }, [isInView]);

  return {
    data,
    error,
    fetchNextPage,
    hasNextPage,
    isFetching,
    isFetchingNextPage,
    status,
    paginationMeta,
    handleGetNextPageParam
  };
};
