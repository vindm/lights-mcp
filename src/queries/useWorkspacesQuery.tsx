import { UseQueryResult, useQuery } from '@tanstack/react-query';
import httpClient from '#/src/api/backendHttpClient';
import type { Workspace } from '#/src/types/Workspace';
import { WorkspaceInvite } from '#/src/types/workspaceInvite';

export type WorkspacesQueryKey = [string];
export const getWorkspacesQueryKey = (): WorkspacesQueryKey => ['getWorkspaces'];
export const getWorkspacesQueryUrl = () => '/workspace';

export function useWorkspacesQuery(opts?: any): UseQueryResult<Workspace[]> {
  return useQuery<Workspace[]>({
    queryKey: getWorkspacesQueryKey(),
    queryFn: () => httpClient.get<Workspace[]>(getWorkspacesQueryUrl()),
    ...opts
  });
}

export function useAllWorkspacesQuery(): UseQueryResult<Workspace[]> {
  return useQuery<Workspace[]>({
    queryKey: ['getWorkspaces', 'all'],
    queryFn: () => httpClient.get('/workspace/all')
  });
}

export function usePendingWorkspacesQuery(): UseQueryResult<WorkspaceInvite[]> {
  return useQuery<WorkspaceInvite[]>({
    queryKey: ['getWorkspaces', 'pending'],
    queryFn: () => httpClient.get<WorkspaceInvite[]>('/invite/pending')
  });
}
