import { useWorkspaceAdsAccount } from '#/packages/workspace/hooks/useWorkspaceAdsAccount';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import { renderHook } from '#/src/utils/test-utils/renderHook';

jest.mock('../../../../src/libs/session/workspace/useWorkspace');

const mockUseWorkspace = useWorkspace as jest.Mock;

describe('useWorkspaceAdsAccount', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return undefined if adsAccountId is not provided', () => {
    mockUseWorkspace.mockReturnValue([{ adsAccount: [] }]);

    const { result } = renderHook(() => useWorkspaceAdsAccount());

    expect(result.current).toBeUndefined();
  });

  it('should return the correct ads account when adsAccountId is provided', () => {
    const mockAdsAccount = { id: 'ads-123', name: 'Test Ads Account' };
    const mockWorkspace = { adsAccount: [mockAdsAccount] };
    mockUseWorkspace.mockReturnValue([mockWorkspace]);

    const { result } = renderHook(() => useWorkspaceAdsAccount('ads-123'));

    expect(result.current).toEqual([mockAdsAccount]);
  });

  it('should return undefined if the ads account is not found', () => {
    const mockWorkspace = { adsAccount: [{ id: 'ads-456', name: 'Another Ads Account' }] };
    mockUseWorkspace.mockReturnValue([mockWorkspace]);

    const { result } = renderHook(() => useWorkspaceAdsAccount('ads-123'));

    expect(result.current).toBeUndefined();
  });
});
