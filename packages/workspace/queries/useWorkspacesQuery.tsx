import { UseQueryResult, useQuery } from '@tanstack/react-query';
import type { Workspace } from '#/packages/workspace/types/Workspace';
import { WorkspaceWithMembers } from '#/packages/workspace/types/Workspace';
import { WorkspaceInvite } from '#/packages/workspace/types/WorkspaceInvite';
import httpClient from '#/src/libs/api/backendHttpClient';

export type WorkspacesQueryKey = [string];
export const getWorkspacesQueryKey = (): WorkspacesQueryKey => ['getWorkspaces'];
export const getWorkspacesQueryUrl = () => '/workspace?include_members=true';

export function useWorkspacesQuery(opts?: any): UseQueryResult<WorkspaceWithMembers[]> {
  return useQuery<WorkspaceWithMembers[]>({
    queryKey: getWorkspacesQueryKey(),
    queryFn: () => httpClient.get<Workspace[]>(getWorkspacesQueryUrl()),
    ...opts
  });
}

interface AllWorkspacesQueryParams {
  pageSize?: number;
  pageNumber?: number;
  query?: string;
}

interface PaginatedWorkspacesResponse {
  workspaces: WorkspaceWithMembers[];
  paginationMeta: {
    pageSize: number;
    maxPage: number;
    count: number;
  };
}

export function useAllWorkspacesQuery(
  params: AllWorkspacesQueryParams = {},
  opts?: any
): UseQueryResult<PaginatedWorkspacesResponse> {
  const { pageSize = 20, pageNumber = 1, query = '' } = params;

  return useQuery<PaginatedWorkspacesResponse>({
    queryKey: ['getWorkspaces', 'all', { pageSize, pageNumber, query }],
    queryFn: () => {
      const searchParams = new URLSearchParams({
        include_members: 'true',
        pageSize: pageSize.toString(),
        pageNumber: pageNumber.toString(),
        ...(query && { query })
      });
      return httpClient.get(`/workspace/all?${searchParams.toString()}`);
    },
    ...opts
  });
}

export function useWorkspaceByIdQuery(
  id: string | null,
  opts?: any
): UseQueryResult<WorkspaceWithMembers | null> {
  return useQuery<WorkspaceWithMembers | null>({
    queryKey: ['getWorkspace', 'byId', id],
    queryFn: () => {
      if (!id) return null;
      return httpClient
        .get(`/workspace/all?query=${id}&pageSize=1&pageNumber=1&include_members=true`)
        .then((response: PaginatedWorkspacesResponse) => {
          const workspace = response.workspaces.find((w) => w.id === id);
          return workspace || null;
        });
    },
    enabled: !!id,
    ...opts
  });
}

export function usePendingWorkspacesQuery(opts?: any): UseQueryResult<WorkspaceInvite[]> {
  return useQuery<WorkspaceInvite[]>({
    queryKey: ['getWorkspaces', 'pending'],
    queryFn: () => httpClient.get<WorkspaceInvite[]>('/invite/pending?include_members=true'),

    ...opts
  });
}
