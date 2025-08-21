import { act, renderHook } from '@testing-library/react';

const saveAsMock: jest.Mock<void, [unknown, (unknown | undefined)?]> = jest.fn();
jest.mock('file-saver', () => ({
  saveAs: (blob: unknown, name?: unknown) => saveAsMock(blob, name)
}));

const unparseMock: jest.Mock<string, [unknown]> = jest.fn((_data: unknown) => 'a,b\n1,2');
jest.mock('papaparse', () => ({
  unparse: (data: unknown) => unparseMock(data)
}));

const xlsxWriteMock: jest.Mock<Uint8Array, [unknown, { bookType: 'xlsx'; type: 'array' }]> =
  jest.fn((_wb: unknown, _opts: { bookType: 'xlsx'; type: 'array' }) => new Uint8Array(1));
jest.mock('xlsx', () => ({
  utils: {
    json_to_sheet: jest.fn(() => ({})),
    book_new: jest.fn(() => ({})),
    book_append_sheet: jest.fn()
  },
  write: (workbook: unknown, options: { bookType: 'xlsx'; type: 'array' }) =>
    xlsxWriteMock(workbook, options)
}));

const toastPromiseMock: jest.Mock<Promise<unknown>, [Promise<unknown>]> = jest.fn(
  (promise: Promise<unknown>) => promise
);
import React from 'react';
jest.mock('react-toastify', () => ({
  toast: {
    promise: (promise: Promise<unknown>) => toastPromiseMock(promise)
  },
  ToastContainer: (props: any) => React.createElement('div', props)
}));

const axiosPostMock = jest.fn(async () => ({ data: { status: 'OK' } }));
jest.mock('axios', () => ({
  create: () => ({
    get: jest.fn(),
    // @ts-expect-error simplify mock signature
    post: (url: string) => axiosPostMock(url),
    put: jest.fn(),
    delete: jest.fn()
  })
}));

const useSubscriptionMock = jest.fn(() => ({
  subscription: { paid: true, type: 'pro', status: 'active' }
}));
jest.mock('../../../subscription/hooks/useSubscription', () => ({
  useSubscription: () => useSubscriptionMock()
}));

const paywallTriggerMock = jest.fn();
jest.mock('../../components/ContentItemActionsProvider', () => ({
  useContentItemsActionsContext: () => ({
    paywallTrigger: (arg: unknown) => paywallTriggerMock(arg)
  })
}));

const useContentItemsMock = jest.fn(() => ({
  contentItemsMap: new Map([
    [
      'test-id',
      {
        id: 'test-id',
        createdAt: Date.now(),
        updatedAt: Date.now(),
        deletedAt: null,
        children: [],
        workspaceId: 'w',
        description: '',
        specs: {
          config: { breakdowns: ['campaign'], adsAccountIds: ['acc1'] },
          columns: [],
          layout: {},
          visualizations: {}
        },
        isRoot: false,
        isFolder: false,
        name: 'n',
        parentId: null,
        type: 'BREAKDOWN_REPORT'
      }
    ]
  ])
}));
jest.mock('../useContentItems', () => ({ useContentItems: () => useContentItemsMock() }));

const useModelAdsAccountsMock: jest.Mock<unknown[], []> = jest.fn(() => []);
jest.mock('../../../model/hooks/AdBreakdownModel/useModelAdsAccount', () => ({
  useModelAdsAccounts: () => useModelAdsAccountsMock()
}));

const useModelFieldsByAdsAccountsMock: jest.Mock<{ modelFieldsMap: Map<unknown, unknown> }, []> =
  jest.fn(() => ({
    modelFieldsMap: new Map()
  }));
jest.mock('../../../model-field/hooks/useModelFieldsByAdsAccountIds', () => ({
  useModelFieldsByAdsAccounts: () => useModelFieldsByAdsAccountsMock()
}));

jest.mock('../../../answer/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryUrl', () => ({
  getAdBreakdownResultQueryUrl: () => '/api/adbreakdown'
}));
jest.mock('../../../answer/queries/useAdBreakdownResultQuery/useAdBreakdownResultQuery', () => ({
  useAdBreakdownQueryKey: () => ['k1', 'k2', { q: 'body' }]
}));

const trackMock: jest.Mock<void, [unknown, unknown?]> = jest.fn();
jest.mock('../../../analytics', () => ({
  useAnalytics: () => ({ track: (event: unknown, payload?: unknown) => trackMock(event, payload) })
}));

let isBlocked = false;
let capturedPromptArgs: unknown[] | null = null;
jest.mock('../../../../src/libs/session/enhancers/NavigationDefender', () => ({
  useNavigationDefender: () => ({
    isBlocked,
    promptForNavigation: (arg1: unknown, arg2: unknown) => {
      capturedPromptArgs = [arg1, arg2] as unknown[];
    }
  })
}));

const publishMutateMock: jest.Mock<Promise<{ publicKey: string }>, []> = jest.fn(async () => ({
  publicKey: 'new-pk'
}));
const unpublishMutateMock: jest.Mock<Promise<void>, []> = jest.fn(async () => undefined);
jest.mock('../../queries/usePublishReportMutation', () => ({
  usePublishReportMutation: () => ({
    mutateAsync: () => publishMutateMock()
  }),
  useUnpublishReportMutation: () => ({
    mutateAsync: () => unpublishMutateMock()
  })
}));

const saveDataWithAnalyticsMock = jest.fn(({ onSuccess }: { onSuccess?: () => void } = {}) => {
  onSuccess?.();
});
jest.mock('../../components/ReportContextProvider', () => ({
  useReportContext: () => ({
    saveDataWithAnalytics: (arg?: { onSuccess?: () => void }) => saveDataWithAnalyticsMock(arg)
  })
}));

// Import the hook after mocks
import { useExportToFile } from '../useExportToFile';

describe('useExportToFile', () => {
  beforeEach(() => {
    jest.useFakeTimers().setSystemTime(new Date('2024-01-01').getTime());
    document.title = 'Test Report';
    axiosPostMock.mockReset();
    saveAsMock.mockReset();
    unparseMock.mockReset();
    xlsxWriteMock.mockReset();
    paywallTriggerMock.mockReset();
    useSubscriptionMock.mockReturnValue({
      subscription: { paid: true, type: 'pro', status: 'active' }
    });
    isBlocked = false;
    capturedPromptArgs = null;
    trackMock.mockReset();
    publishMutateMock.mockReset();
    unpublishMutateMock.mockReset();
    global.fetch = jest.fn(async () => ({
      json: async () => ({ url: 'https://example.com/file.pdf' })
    })) as unknown as typeof fetch;
    window.open = jest.fn();
    axiosPostMock.mockResolvedValue({
      data: {
        status: 'OK',
        result: [
          {
            campaign: 'c1',
            a: 1,
            b: 2
          }
        ]
      }
    });
  });

  it('triggers paywall for CSV when subscription is not paid', async () => {
    useSubscriptionMock.mockReturnValue({
      subscription: { paid: false, type: 'free', status: 'active' }
    });
    const { result } = renderHook(() =>
      useExportToFile({ id: 'test-id', published: false, publicKey: undefined })
    );

    await act(async () => {
      await result.current.exportToCsv();
    });

    expect(paywallTriggerMock).toHaveBeenCalled();
    expect(trackMock).toHaveBeenCalledWith('upgrade.paywall.csv', expect.any(Object));
    expect(saveAsMock).not.toHaveBeenCalled();
  });

  it('exports CSV when paid and not blocked', async () => {
    axiosPostMock.mockResolvedValue({
      data: { status: 'OK', result: [{ campaign: 'c1', a: 1, b: 2 }] }
    });

    const { result } = renderHook(() =>
      useExportToFile({ id: 'test-id', published: false, publicKey: undefined })
    );

    await act(async () => {
      await result.current.exportToCsv();
    });

    expect(axiosPostMock).toHaveBeenCalled();
    expect(unparseMock).toHaveBeenCalled();
    expect(saveAsMock).toHaveBeenCalled();
  });

  it('exports XLSX when paid and not blocked', async () => {
    axiosPostMock.mockResolvedValue({
      data: { status: 'OK', result: [{ campaign: 'c1', a: 1, b: 2 }] }
    });

    const { result } = renderHook(() =>
      useExportToFile({ id: 'test-id', published: false, publicKey: undefined })
    );

    await act(async () => {
      await result.current.exportToExcel();
    });

    expect(axiosPostMock).toHaveBeenCalled();
    expect(xlsxWriteMock).toHaveBeenCalledWith(expect.any(Object), {
      bookType: 'xlsx',
      type: 'array'
    });
    expect(saveAsMock).toHaveBeenCalled();
  });

  it('opens PDF when already published', async () => {
    const { result } = renderHook(() =>
      useExportToFile({ id: 'test-id', published: true, publicKey: 'pk' })
    );

    await act(async () => {
      await result.current.exportToPdf();
    });

    expect(global.fetch).toHaveBeenCalledWith('/api/pdf?publicKey=pk&timestamp=1704067200000');
    expect(window.open).toHaveBeenCalledWith('https://example.com/file.pdf', '_self');
    expect(publishMutateMock).not.toHaveBeenCalled();
    expect(unpublishMutateMock).not.toHaveBeenCalled();
  });

  it.skip('publishes, opens, and unpublishes when not published', async () => {
    const { result } = renderHook(() =>
      useExportToFile({ id: 'test-id', published: false, publicKey: undefined })
    );

    await act(async () => {
      await result.current.exportToPdf();
    });

    expect(publishMutateMock).toHaveBeenCalled();
    expect(global.fetch).toHaveBeenCalledWith('/api/pdf?publicKey=new-pk&timestamp=1704067200000');
    expect(unpublishMutateMock).toHaveBeenCalled();
  });

  it('prompts when blocked and proceeds after confirm (CSV)', async () => {
    isBlocked = true;
    axiosPostMock.mockResolvedValue({
      data: { status: 'OK', result: [{ campaign: 'c1', a: 1, b: 2 }] }
    });

    const { result } = renderHook(() =>
      useExportToFile({ id: 'test-id', published: false, publicKey: undefined })
    );

    await act(async () => {
      await result.current.exportToCsv();
    });

    expect(capturedPromptArgs).not.toBeNull();
    const [, opts] = capturedPromptArgs as [unknown, { onConfirm: () => void }];

    await act(async () => {
      opts.onConfirm();
    });

    expect(saveDataWithAnalyticsMock).toHaveBeenCalled();
    expect(saveAsMock).toHaveBeenCalled();
  });
});
