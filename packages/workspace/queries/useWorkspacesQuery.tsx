import { UseQueryResult, useQuery } from '@tanstack/react-query';
import { OrganizationWorkspace } from '#/packages/api/organization';
import { WorkspaceWithMembers } from '#/packages/workspace/types/Workspace';
import httpClient from '#/src/libs/api/backendHttpClient';
import { transformToOrganizationWorkspace } from '../../api/lib/transform-to-organization-workspace.helper';

export type WorkspacesQueryKey = [string];
export const getWorkspacesQueryKey = (): WorkspacesQueryKey => ['getWorkspaces'];
export const getWorkspacesQueryUrl = () => '/workspace?include_members=true';

export function useWorkspacesQuery(opts?: any): UseQueryResult<OrganizationWorkspace[]> {
  return useQuery<WorkspaceWithMembers[], Error, OrganizationWorkspace[]>({
    queryKey: getWorkspacesQueryKey(),
    queryFn: () => httpClient.get<WorkspaceWithMembers[]>(getWorkspacesQueryUrl()),
    select: (data) =>
      data.map((workspace) =>
        transformToOrganizationWorkspace({
          workspace
        })
      ),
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

const pageSize = 100;

export function useAllWorkspacesQuery(
  params: AllWorkspacesQueryParams = {},
  opts?: any
): UseQueryResult<PaginatedWorkspacesResponse> {
  const { pageNumber = 0, query = '' } = params;

  return useQuery<PaginatedWorkspacesResponse>({
    queryKey: ['getWorkspaces', 'all', { pageNumber, query }],
    queryFn: () => {
      const searchParams = new URLSearchParams({
        include_members: 'true',
        page_size: pageSize.toString(),
        page: pageNumber.toString(),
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
