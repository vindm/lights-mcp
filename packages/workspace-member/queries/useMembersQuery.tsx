import { useQuery } from '@tanstack/react-query';
import { getWorkspaceQueryUrl } from '#/packages/workspace/queries/useWorkspaceQuery';
import type { Workspace } from '#/packages/workspace/types/Workspace';
import type { WorkspaceMember } from '#/packages/workspace/types/WorkspaceMember';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useSessionWorkspaceId } from '#/src/libs/session/workspace/useWorkspace';

export const getMembersQueryKey = (workspaceId?: Workspace['id'] | null) => [
  'getMembers',
  workspaceId
];
export const getMembersQueryUrl = (workspaceId?: Workspace['id'] | null) =>
  `${getWorkspaceQueryUrl(workspaceId)}/member`;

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
