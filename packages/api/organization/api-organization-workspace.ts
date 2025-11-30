import { UseQueryOptions, useQuery } from '@tanstack/react-query';
import { Workspace } from '#/packages/workspace/types/Workspace';
import { WorkspaceMemberAccepted } from '#/packages/workspace/types/WorkspaceMember';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useSessionOrganizationId } from '#/src/libs/session/workspace/useWorkspace';
import { ApiQueryArgs } from '../lib/api-type-utils';

export const organizationWorkspaceQueryKeys = {
  list: (organizationId: string) => ['organization-workspaces', organizationId] as const
};

export type OrganizationWorkspace = Workspace & {
  invite?: {
    id: string;
    fromName: string;
  };
  sampleMembers?: WorkspaceMemberAccepted[];
  memberCount?: number;
  membership?: {
    inviteId?: string;
    memberId?: string;
  };
};

type UseReadOrganizationWorkspacesResponse = OrganizationWorkspace[];

type UseReadOrganizationWorkspacesQueryArgs = ApiQueryArgs<{
  params: {
    includeAll?: boolean;
    includePending?: boolean;
    includeMembers?: boolean;
  };
}>;

export const useReadOrganizationWorkspaces = (
  {
    params: { includeAll = false, includePending = false, includeMembers = false }
  }: UseReadOrganizationWorkspacesQueryArgs,
  {
    enabled
  }: Omit<UseQueryOptions<UseReadOrganizationWorkspacesResponse>, 'queryKey' | 'queryFn'> = {}
) => {
  const organizationId = useSessionOrganizationId();

  const queryParams = new URLSearchParams({
    include_all: includeAll.toString(),
    include_pending: includePending.toString(),
    include_members: includeMembers.toString()
  });

  return useQuery<UseReadOrganizationWorkspacesResponse>({
    // organizationId is guaranteed to be defined due to it being used as the value of the enabled option
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    queryKey: organizationWorkspaceQueryKeys.list(organizationId!),
    queryFn: () =>
      httpClient.get<UseReadOrganizationWorkspacesResponse>(
        `/organizations/${organizationId}/workspaces?${queryParams}`
      ),
    enabled: !!organizationId && enabled
  });
};
