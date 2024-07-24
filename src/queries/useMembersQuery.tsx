import { useQuery } from '@tanstack/react-query';
import httpClient from '#/src/api/backendHttpClient';
import { useSessionWorkspaceId } from '#/src/context/session/hooks/useWorkspace';
import type { Workspace } from '#/src/types/Workspace';
import type { WorkspaceMember } from '#/src/types/WorkspaceMember';

export const getMembersQueryKey = (workspaceId?: Workspace['id'] | null) => [
  'getMembers',
  workspaceId
];
export const getMembersQueryUrl = (workspaceId?: Workspace['id'] | null) =>
  `/workspace/${workspaceId}/member`;

export function useMembersQuery(workspaceId?: Workspace['id']) {
  const currentWorkspaceId = useSessionWorkspaceId();
  const finalWorkspaceId = workspaceId || currentWorkspaceId;

  return useQuery<WorkspaceMember[]>({
    queryKey: getMembersQueryKey(finalWorkspaceId),
    queryFn: ({ queryKey }) =>
      httpClient.get<WorkspaceMember[]>(getMembersQueryUrl(queryKey[1] as Workspace['id'] | null)),
    enabled: Boolean(finalWorkspaceId)
  });
}
