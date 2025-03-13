import { useQuery } from '@tanstack/react-query';
import { useContentItemByPublicKeyQuery } from '#/packages/content-item/queries/useContentItemByPublicKeyQuery';
import { useContentItemQuery } from '#/packages/content-item/queries/useContentItemQuery';
import { useContentItemsQuery } from '#/packages/content-item/queries/useContentItemsQuery';
import { useSubscriberQuery } from '#/packages/subscription/queries/useSubscriberQuery';
import { useAdBreakdownResultQuery } from '#/src/queries/useAdBreakdownResultQuery/useAdBreakdownResultQuery';
import { renderHook } from '#/src/utils/test-utils/renderHook';
import { useIsWaitingForReportUpdate } from '../useIsWaitingForReportUpdate';

jest.mock('@tanstack/react-query', () => ({
  ...jest.requireActual('@tanstack/react-query'),
  useQuery: jest.fn()
}));
jest.mock('axios', () => ({
  post: jest.fn(),
  create: jest.fn()
}));
jest.mock('../../../../packages/content-item/queries/useContentItemsQuery');
jest.mock('../../../../packages/content-item/queries/useContentItemQuery');
jest.mock('../../../../packages/subscription/queries/useSubscriberQuery');
jest.mock('../../../../packages/content-item/queries/useContentItemByPublicKeyQuery');
jest.mock('../useIsWaitingForReportUpdate');
jest.mock('../../../../packages/subscription/hooks/useSubscription', () => ({
  useSubscription: jest.fn()
}));
const mockSubscriber = { id: '123', name: 'Test Subscriber' };

describe('useAdBreakdownResultQuery', () => {
  const mockUseQueryMock = useQuery as jest.Mock;
  const mockUseContentItemsQueryMock = useContentItemsQuery as jest.Mock;
  const mockUseSubscriberQuery = useSubscriberQuery as jest.Mock;
  const mockUseContentItemQueryMock = useContentItemQuery as jest.Mock;
  const mockUseContentItemByPublicKeyQueryMock = useContentItemByPublicKeyQuery as jest.Mock;
  const mockUseIsWaitingForReportUpdateMock = useIsWaitingForReportUpdate as jest.Mock;

  beforeEach(() => {
    mockUseSubscriberQuery.mockReturnValue({ data: mockSubscriber, isLoading: false });
    mockUseContentItemsQueryMock.mockReturnValue({ data: [{ item: 'internal-report' }] });
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  const model = {
    id: 'test-id',
    modelData: {
      config: {
        selectedVisualization: 'chart-type'
      }
    }
  };

  it('should fetch public report data', () => {
    mockUseContentItemByPublicKeyQueryMock.mockReturnValue({ data: { item: 'public-report' } });
    mockUseIsWaitingForReportUpdateMock.mockReturnValue({
      needToWaitForReportUpdate: false,
      isWaitingForReportUpdate: false
    });
    mockUseQueryMock.mockReturnValue({ data: 'query-data' });
    mockUseContentItemQueryMock.mockReturnValue({ data: undefined });

    const { result } = renderHook(() =>
      // @ts-expect-error - we don't need to provide all properties
      useAdBreakdownResultQuery(model, 'chart-type', { public: true, enabled: true })
    );

    expect(mockUseContentItemByPublicKeyQueryMock).toHaveBeenCalledWith('test-id');
    expect(mockUseContentItemQueryMock).toHaveBeenCalledWith(undefined);
    expect(result.current.data).toBe('query-data');
  });

  it('should fetch internal report data', () => {
    mockUseContentItemQueryMock.mockReturnValue({ data: 'internal-report' });
    mockUseIsWaitingForReportUpdateMock.mockReturnValue({
      needToWaitForReportUpdate: false,
      isWaitingForReportUpdate: false
    });
    mockUseQueryMock.mockReturnValue({ data: 'query-data' });
    mockUseContentItemByPublicKeyQueryMock.mockReturnValue({ data: undefined });

    const { result } = renderHook(() =>
      // @ts-expect-error - we don't need to provide all properties
      useAdBreakdownResultQuery(model, 'chart-type', { public: false, enabled: true })
    );

    expect(mockUseContentItemQueryMock).toHaveBeenCalledWith('test-id');
    expect(mockUseContentItemByPublicKeyQueryMock).toHaveBeenCalledWith(undefined);
    expect(result.current.data).toBe('query-data');
  });

  it('should handle waiting for report update', () => {
    mockUseContentItemQueryMock.mockReturnValue({ data: 'internal-report' });
    mockUseIsWaitingForReportUpdateMock.mockReturnValue({
      needToWaitForReportUpdate: true,
      isWaitingForReportUpdate: true
    });
    mockUseQueryMock.mockReturnValue({ data: 'query-data' });
    mockUseContentItemByPublicKeyQueryMock.mockReturnValue({ data: undefined });

    const { result } = renderHook(() =>
      // @ts-expect-error - we don't need to provide all properties
      useAdBreakdownResultQuery(model, 'chart-type', { public: false, enabled: true })
    );

    expect(result.current.isWaiting).toBe(true);
  });

  it('should keep previous data when specified', () => {
    mockUseContentItemQueryMock.mockReturnValue({ data: 'internal-report' });
    mockUseIsWaitingForReportUpdateMock.mockReturnValue({
      needToWaitForReportUpdate: false,
      isWaitingForReportUpdate: false
    });
    mockUseQueryMock
      .mockReturnValueOnce({ data: 'old-data' })
      .mockReturnValueOnce({ data: undefined });
    mockUseContentItemByPublicKeyQueryMock.mockReturnValue({ data: undefined });

    const { result, rerender } = renderHook(
      ({ enabled }) =>
        // @ts-expect-error - we don't need to provide all properties
        useAdBreakdownResultQuery(model, 'chart-type', {
          public: false,
          enabled,
          keepPreviousData: true
        }),
      { initialProps: { enabled: true } }
    );

    rerender({ enabled: false });

    expect(result.current.data).toBe('old-data');
  });
});
