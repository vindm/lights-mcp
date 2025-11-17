import { useQuery } from '@tanstack/react-query';
import { Workspace } from '#/packages/workspace/types/Workspace';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useSessionOrganizationId } from '#/src/libs/session/workspace/useWorkspace';

const organizationWorkspaceQueryKeys = {
  list: (organizationId: string) => ['organization-workspaces', organizationId] as const
};

export type UseReadOrganizationWorkspacesResponse = Workspace[];

export const useReadOrganizationWorkspaces = () => {
  const organizationId = useSessionOrganizationId();

  return useQuery<UseReadOrganizationWorkspacesResponse>({
    queryKey: organizationWorkspaceQueryKeys.list(organizationId!),
    queryFn: () =>
      httpClient.get<UseReadOrganizationWorkspacesResponse>(
        `/organizations/${organizationId}/workspaces`
      ),
    enabled: !!organizationId
  });
};
