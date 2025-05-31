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

export function useAllWorkspacesQuery(opts?: any): UseQueryResult<WorkspaceWithMembers[]> {
  return useQuery<WorkspaceWithMembers[]>({
    queryKey: ['getWorkspaces', 'all'],
    queryFn: () => httpClient.get('/workspace/all?include_members=true'),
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
