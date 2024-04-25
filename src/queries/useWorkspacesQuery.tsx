import { UseQueryResult, useQuery } from '@tanstack/react-query';
import httpClient from '#/src/api/backendHttpClient';
import type { Workspace } from '#/src/types/Workspace';

export type WorkspacesQueryKey = [string];
export const getWorkspacesQueryKey = (): WorkspacesQueryKey => ['getWorkspaces'];
export const getWorkspacesQueryUrl = () => '/workspace';

export function useWorkspacesQuery(opts?: any): UseQueryResult<Workspace[]> {
  return useQuery({
    queryKey: getWorkspacesQueryKey(),
    queryFn: () => httpClient.get<Workspace[]>(getWorkspacesQueryUrl()),
    ...opts
  });
}

export function useAllWorkspacesQuery(): UseQueryResult<Workspace[]> {
  return useQuery({
    queryKey: ['getWorkspaces', 'all'],
    queryFn: () => httpClient.get<Workspace[]>('/workspace/all')
  });
}

export function usePendingWorkspacesQuery(): UseQueryResult<Workspace[]> {
  return useQuery({
    queryKey: ['getWorkspaces', 'pending'],
    queryFn: () => httpClient.get<Workspace[]>('/invite/pending')
  });
}
