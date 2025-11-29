import { UseQueryOptions, UseQueryResult, useQuery } from '@tanstack/react-query';
import { transformToOrganizationWorkspace } from '#/packages/api/lib/transform-to-organization-workspace.helper';
import { WorkspaceInvite } from '#/packages/workspace/types/WorkspaceInvite';
import httpClient from '#/src/libs/api/backendHttpClient';
import {
  WorkspaceInvites,
  WorkspaceInvitesResponse,
  WorkspaceInvitesResponseWithOrganizations
} from './usePendingWorkspacesQuery.type';

const isResponseWithOrganizations = (
  data: WorkspaceInvitesResponse
): data is WorkspaceInvitesResponseWithOrganizations => {
  return 'organizations' in data;
};

const transformPendingWorkspaceQueryResponse = (data: WorkspaceInvite[]): WorkspaceInvites => {
  if (!isResponseWithOrganizations(data)) {
    return data;
  }

  return data.invites.map((invite) => {
    return {
      ...invite,
      // transform the workspace of the invite object to have the unified structure of an organization workspace
      workspace: {
        ...invite.workspace,
        ...transformToOrganizationWorkspace({
          workspace: invite.workspace,
          workspaceInvite: invite
        })
      },
      organization: data.organizations.find(
        (organization) => organization.id === invite.organizationId
      )
    };
  });
};

export const usePendingWorkspacesQuery = (
  opts?: Omit<UseQueryOptions<WorkspaceInvites>, 'queryKey' | 'queryFn' | 'select'>
): UseQueryResult<WorkspaceInvites> => {
  return useQuery<ReturnType<typeof transformPendingWorkspaceQueryResponse>>({
    queryKey: ['getWorkspaces', 'pending'],
    queryFn: () => httpClient.get<WorkspaceInvite[]>('/invite/pending?include_members=true'),
    select: transformPendingWorkspaceQueryResponse,
    ...opts
  });
};
