import { useQueryClient } from '@tanstack/react-query';
import { act, useContext } from 'react';
import { useWorkspaceQuery } from '#/packages/workspace/queries/useWorkspaceQuery';
import { renderHook } from '#/src/utils/test-utils/renderHook';
import { useWorkspace } from '../useWorkspace';

jest.mock('@tanstack/react-query', () => ({
  ...jest.requireActual('@tanstack/react-query'),
  useQueryClient: jest.fn()
}));
jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn()
}));

jest.mock('../../../../../packages/workspace/queries/useWorkspaceQuery', () => ({
  useWorkspaceQuery: jest.fn(),
  getWorkspaceQueryKey: (id: string) => `workspace-${id}`
}));
jest.mock('../../../../../packages/subscription/hooks/useSubscription', () => ({
  useSubscription: jest.fn()
}));

const mockUseQueryClient = useQueryClient as jest.Mock;
const mockUseContext = useContext as jest.Mock;
const mockUseWorkspaceQuery = useWorkspaceQuery as jest.Mock;
const mockGetQueryData = jest.fn();
const mockQueryClient = { setQueryData: jest.fn(), getQueryData: mockGetQueryData };
const mockSetWorkspaceId = jest.fn();
const mockSetOrganizationId = jest.fn();
const mockContext = {
  workspaceId: '123',
  setWorkspaceId: mockSetWorkspaceId,
  setOrganizationId: mockSetOrganizationId
};
const mockWorkspace = { id: '123', name: 'Test Workspace' };
describe('useWorkspace', () => {
  beforeEach(() => {
    mockUseContext.mockReturnValue(mockContext);
    mockUseQueryClient.mockReturnValue(mockQueryClient);
    mockUseWorkspaceQuery.mockReturnValue({ data: mockWorkspace, isLoading: false });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should initialize correctly with context and query client', () => {
    mockGetQueryData.mockReturnValue(mockWorkspace);

    const { result } = renderHook(() => useWorkspace());

    expect(result.current[0]).toEqual(mockWorkspace);
    expect(result.current[2]).toBe(false);
  });

  it('should update query data and context when setWorkspace is called', () => {
    const mockWorkspace = {
      id: '123',
      name: 'Test Workspace',
      adsAccount: [],
      organizationId: 'org-123'
    };

    mockUseWorkspaceQuery.mockReturnValue({ data: mockWorkspace, isLoading: false });

    const { result } = renderHook(() => useWorkspace());
    const setWorkspace = result.current[1];

    act(() => {
      // @ts-expect-error - we don't need to provide all properties
      setWorkspace(mockWorkspace, { setCookies: false });
    });

    expect(mockQueryClient.setQueryData).toHaveBeenCalledWith('workspace-123', mockWorkspace);
    expect(mockSetWorkspaceId).toHaveBeenCalledWith('123');
    expect(mockSetOrganizationId).toHaveBeenCalledWith('org-123');
  });
});
