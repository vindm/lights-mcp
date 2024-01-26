import { useQuery } from '@tanstack/react-query';
import type { Workspace } from '#/src/types/Workspace';
import type { WorkspaceMember } from '#/src/types/WorkspaceMember';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import httpClient from '#/src/api/backendHttpClient';

export const getMembersQueryKey = (workspaceId?: Workspace['id'] | null) => [
  'getMembers',
  workspaceId
];
export const getMembersQueryUrl = (workspaceId?: Workspace['id'] | null) =>
  `/workspace/${workspaceId}/member`;

export function useMembersQuery() {
  const workspaceId = useWorkspace()[0]?.id;

  return useQuery<WorkspaceMember[]>({
    queryKey: getMembersQueryKey(workspaceId),
    queryFn: ({ queryKey }) =>
      httpClient.get<WorkspaceMember[]>(getMembersQueryUrl(queryKey[1] as Workspace['id'] | null)),
    enabled: Boolean(workspaceId)
  });
}
