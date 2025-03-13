import { useQueryClient } from '@tanstack/react-query';
import { usePathname } from 'next/navigation';
import { act, useContext } from 'react';
import { useContentItemsQuery } from '#/packages/content-item/queries/useContentItemsQuery';
import { useSubscriberQuery } from '#/packages/subscription/queries/useSubscriberQuery';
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
jest.mock('next/navigation');
jest.mock('../../../../../packages/content-item/queries/useContentItemsQuery');
jest.mock('../../../../../packages/subscription/queries/useSubscriberQuery');
jest.mock('../../../../../packages/workspace/queries/useWorkspaceQuery', () => ({
  useWorkspaceQuery: jest.fn(),
  getWorkspaceQueryKey: (id: string) => `workspace-${id}`
}));
jest.mock('../../../../../packages/subscription/hooks/useSubscription', () => ({
  useSubscription: jest.fn()
}));

const mockUseQueryClient = useQueryClient as jest.Mock;
const mockUseContext = useContext as jest.Mock;
const mockUseContentItemsQueryMock = useContentItemsQuery as jest.Mock;
const mockUsePathname = usePathname as jest.Mock;
const mockUseWorkspaceQuery = useWorkspaceQuery as jest.Mock;
const mockUseSubscriberQuery = useSubscriberQuery as jest.Mock;
const mockGetQueryData = jest.fn();
const mockQueryClient = { setQueryData: jest.fn(), getQueryData: mockGetQueryData };
const mockSetWorkspaceId = jest.fn();
const mockContext = { workspaceId: '123', setWorkspaceId: mockSetWorkspaceId };
const mockWorkspace = { id: '123', name: 'Test Workspace' };
const mockSubscriber = { id: '123', name: 'Test Subscriber' };

describe('useWorkspace', () => {
  beforeEach(() => {
    mockUseContext.mockReturnValue(mockContext);
    mockUseQueryClient.mockReturnValue(mockQueryClient);
    mockUseContentItemsQueryMock.mockReturnValue({ data: [{ item: 'internal-report' }] });
    mockUsePathname.mockReturnValue('/current-path');
    mockUseWorkspaceQuery.mockReturnValue({ data: mockWorkspace, isLoading: false });
    mockUseSubscriberQuery.mockReturnValue({ data: mockSubscriber, isLoading: false });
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
    const mockWorkspace = { id: '123', name: 'Test Workspace' };

    mockUseWorkspaceQuery.mockReturnValue({ data: mockWorkspace, isLoading: false });

    const { result } = renderHook(() => useWorkspace());
    const setWorkspace = result.current[1];

    act(() => {
      // @ts-expect-error - we don't need to provide all properties
      setWorkspace(mockWorkspace);
    });

    expect(mockQueryClient.setQueryData).toHaveBeenCalledWith('workspace-123', mockWorkspace);
    expect(mockSetWorkspaceId).toHaveBeenCalledWith('123');
  });
});
