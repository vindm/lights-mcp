import { renderHook } from '@testing-library/react';
import { useContentItems } from '#/packages/content-item/hooks/useContentItems';
import { useAmountOfFoldersAndReports } from '../useAmountOfFoldersAndReports';

jest.mock('../../../../packages/content-item/hooks/useContentItems');

describe('useAmountOfFoldersAndReports', () => {
  const mockUseContentItems = useContentItems as jest.Mock;

  beforeEach(() => {
    mockUseContentItems.mockReturnValue({
      contentItemsMap: new Map()
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should return null if no children are provided', () => {
    const { result } = renderHook(() => useAmountOfFoldersAndReports({ children: [] }));
    expect(result.current).toBeNull();
  });

  it('should return null if no matching content items are found', () => {
    mockUseContentItems.mockReturnValue({
      contentItemsMap: new Map([
        ['1', { id: '1', isFolder: true, type: 'BOARD' }],
        ['2', { id: '2', isFolder: false, type: 'BREAKDOWN_REPORT' }]
      ])
    });

    const { result } = renderHook(() => useAmountOfFoldersAndReports({ children: ['3', '4'] }));
    expect(result.current).toBeNull();
  });

  it('should return correct amount of reports and folders', () => {
    mockUseContentItems.mockReturnValue({
      contentItemsMap: new Map([
        ['1', { id: '1', isFolder: true, type: 'BOARD' }],
        ['2', { id: '2', isFolder: false, type: 'BREAKDOWN_REPORT' }]
      ])
    });

    const { result } = renderHook(() => useAmountOfFoldersAndReports({ children: ['1', '2'] }));
    expect(result.current).toBe('1 board, 1 report');
  });

  it('should handle multiple reports and folders correctly', () => {
    mockUseContentItems.mockReturnValue({
      contentItemsMap: new Map([
        ['1', { id: '1', isFolder: true, type: 'BOARD' }],
        ['2', { id: '2', isFolder: true, type: 'BOARD' }],
        ['3', { id: '3', isFolder: false, type: 'BREAKDOWN_REPORT' }],
        ['4', { id: '4', isFolder: false, type: 'BREAKDOWN_REPORT' }]
      ])
    });

    const { result } = renderHook(() =>
      useAmountOfFoldersAndReports({ children: ['1', '2', '3', '4'] })
    );
    expect(result.current).toBe('2 boards, 2 reports');
  });

  it('should return correct singular and plural forms', () => {
    mockUseContentItems.mockReturnValue({
      contentItemsMap: new Map([
        ['1', { id: '1', isFolder: true, type: 'BOARD' }],
        ['2', { id: '2', isFolder: false, type: 'BREAKDOWN_REPORT' }]
      ])
    });

    const { result } = renderHook(() => useAmountOfFoldersAndReports({ children: ['1'] }));
    expect(result.current).toBe('1 board');

    const { result: result2 } = renderHook(() => useAmountOfFoldersAndReports({ children: ['2'] }));
    expect(result2.current).toBe('1 report');
  });
});
