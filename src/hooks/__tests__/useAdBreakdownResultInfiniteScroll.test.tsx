import { useInfiniteQuery } from '@tanstack/react-query';
import { renderHook } from '@testing-library/react';
import { usePaginationMetaQuery } from '#/src/components/visualizations/AdBreakdownTable/pagination/usePaginationMetaQuery';
import {
  useAdBreakdownResultInfiniteScroll,
  useAdBreakdownResultInfiniteScrollProps
} from '../useAdBreakdownResultInfiniteScroll';
import { useObserver } from '../useObserver';

jest.mock('../useObserver');
jest.mock('../../components/visualizations/AdBreakdownTable/pagination/usePaginationMetaQuery');
jest.mock('@tanstack/react-query');

describe('useAdBreakdownResultInfiniteScroll', () => {
  let mockFetchNextPage: jest.Mock;
  let mockUseObserver: jest.Mock;
  let mockUsePaginationMetaQuery: jest.Mock;
  let mockUseInfiniteQuery: jest.Mock;

  beforeEach(() => {
    mockFetchNextPage = jest.fn();
    mockUsePaginationMetaQuery = usePaginationMetaQuery as jest.Mock;
    mockUseInfiniteQuery = useInfiniteQuery as jest.Mock;
    mockUseObserver = useObserver as jest.Mock;

    mockUseObserver.mockReturnValue({});
    mockUsePaginationMetaQuery.mockReturnValue({ data: { maxPage: 5 } });
    mockUseInfiniteQuery.mockReturnValue({
      data: [],
      error: null,
      fetchNextPage: mockFetchNextPage,
      hasNextPage: true,
      isFetching: false,
      isFetchingNextPage: false,
      status: 'idle'
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should initialize correctly', () => {
    const targetRef = { current: document.createElement('div') };
    const props: useAdBreakdownResultInfiniteScrollProps = {
      // @ts-expect-error - testing purposes
      queryKey: ['key1', 'key2'],
      queryFn: jest.fn(),
      targetRef
    };

    renderHook(() => useAdBreakdownResultInfiniteScroll(props));

    expect(mockUseObserver).toHaveBeenCalledWith({
      ref: targetRef,
      onIntersect: expect.any(Function),
      enabled: undefined
    });
  });

  it('should call fetchNextPage when onIntersect is triggered', () => {
    const targetRef = { current: document.createElement('div') };
    const props: useAdBreakdownResultInfiniteScrollProps = {
      // @ts-expect-error - testing purposes
      queryKey: ['key1', 'key2'],
      queryFn: jest.fn(),
      targetRef,
      enabled: true
    };

    renderHook(() => useAdBreakdownResultInfiniteScroll(props));

    const onIntersect = mockUseObserver.mock.calls[0][0].onIntersect;
    onIntersect();

    expect(mockFetchNextPage).toHaveBeenCalled();
  });

  it('should not call fetchNextPage when isFetching is true', () => {
    mockUseInfiniteQuery.mockReturnValue({
      data: [],
      error: null,
      fetchNextPage: mockFetchNextPage,
      hasNextPage: true,
      isFetching: true,
      isFetchingNextPage: false,
      status: 'idle'
    });

    const targetRef = { current: document.createElement('div') };
    const props: useAdBreakdownResultInfiniteScrollProps = {
      // @ts-expect-error - testing purposes
      queryKey: ['key1', 'key2'],
      queryFn: jest.fn(),
      targetRef,
      enabled: true,
      onIntersect: jest.fn()
    };

    renderHook(() => useAdBreakdownResultInfiniteScroll(props));

    const onIntersect = mockUseObserver.mock.calls[0][0].onIntersect;

    expect(onIntersect).toBeUndefined();
    expect(mockFetchNextPage).not.toHaveBeenCalled();
  });

  it('should handle getNextPageParam correctly', () => {
    const targetRef = { current: document.createElement('div') };
    const props: useAdBreakdownResultInfiniteScrollProps = {
      // @ts-expect-error - testing purposes
      queryKey: ['key1', 'key2'],
      queryFn: jest.fn(),
      targetRef,
      enabled: true
    };

    const { result } = renderHook(() => useAdBreakdownResultInfiniteScroll(props));

    const nextPageParam = result.current.handleGetNextPageParam({}, [1, 2, 3, 4]);
    expect(nextPageParam).toBe(4);

    const noNextPageParam = result.current.handleGetNextPageParam({}, [1, 2, 3, 4, 5]);
    expect(noNextPageParam).toBeUndefined();
  });

  it('should return correct values from useAdBreakdownResultInfiniteScroll', () => {
    const targetRef = { current: document.createElement('div') };
    const props: useAdBreakdownResultInfiniteScrollProps = {
      // @ts-expect-error - testing purposes
      queryKey: ['key1', 'key2'],
      queryFn: jest.fn(),
      targetRef,
      enabled: true
    };

    const { result } = renderHook(() => useAdBreakdownResultInfiniteScroll(props));

    expect(result.current.data).toEqual([]);
    expect(result.current.error).toBeNull();
    expect(result.current.fetchNextPage).toBe(mockFetchNextPage);
    expect(result.current.hasNextPage).toBe(true);
    expect(result.current.isFetching).toBe(false);
    expect(result.current.isFetchingNextPage).toBe(false);
    expect(result.current.status).toBe('idle');
    expect(result.current.paginationMeta).toEqual({ maxPage: 5 });
  });
});
