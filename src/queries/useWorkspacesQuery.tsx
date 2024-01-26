import { useQuery } from '@tanstack/react-query';
import type { Workspace } from '#/src/types/Workspace';
import httpClient from '#/src/api/backendHttpClient';

export const getWorkspacesQueryKey = () => ['getWorkspaces'];
export const getWorkspacesQueryUrl = () => '/workspace';

export function useWorkspacesQuery(opts?: any) {
  return useQuery({
    queryKey: getWorkspacesQueryKey(),
    queryFn: () => httpClient.get<Workspace[]>(getWorkspacesQueryUrl()),
    ...opts
  });
}
