import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Role } from '#/packages/permissions/permissions';
import { Workspace } from '#/packages/workspace/types/Workspace';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useSessionOrganizationId } from '#/src/libs/session/workspace/useWorkspace';
import { ApiQueryArgs } from '../api-type-utils';

const organizationMemberQueryKeys = {
  list: (organizationId: string) => ['organization-members', organizationId]
};

type OrganizationMemberBase = {
  email: string;
  role: Role;
  workspaces: Pick<Workspace, 'id' | 'name'>[];
};

export type OrganizationMemberAccepted = OrganizationMemberBase & {
  accepted: true;
  firstName: string;
  lastName: string;
  profilePictureUrl: string;
  userId: string;
  memberId: string;
};

export type OrganizationMemberPending = OrganizationMemberBase & {
  accepted: false;
  inviteId: string;
};

export type OrganizationMember = OrganizationMemberAccepted | OrganizationMemberPending;

export type UseReadOrganizationMembersResponse = OrganizationMember[];

export const useReadOrganizationMembers = () => {
  const organizationId = useSessionOrganizationId();

  return useQuery({
    // organizationId is guaranteed to be defined due to it being used as the value of the enabled option
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    queryKey: organizationMemberQueryKeys.list(organizationId!),
    queryFn: () =>
      httpClient.get<UseReadOrganizationMembersResponse>(
        `/organizations/${organizationId}/members`
      ),
    enabled: !!organizationId
  });
};

export type UseDeleteOrganizationMemberQueryArgs = ApiQueryArgs<{ params: { memberId: string } }>;

export const useDeleteOrganizationMember = () => {
  const organizationId = useSessionOrganizationId();

  return useMutation({
    mutationFn: ({ params: { memberId } }: UseDeleteOrganizationMemberQueryArgs) =>
      httpClient.del<void>(`/organizations/${organizationId}/members/${memberId}`)
  });
};

export type UseDeleteOrganizationInviteQueryArgs = ApiQueryArgs<{ params: { inviteId: string } }>;

export const useDeleteOrganizationInvite = () => {
  const queryClient = useQueryClient();
  const organizationId = useSessionOrganizationId();

  return useMutation({
    mutationFn: ({ params: { inviteId } }: UseDeleteOrganizationInviteQueryArgs) =>
      httpClient.del<void>(`/organizations/${organizationId}/invites/${inviteId}`),
    onSuccess: () => {
      queryClient.invalidateQueries({
        // organizationId is guaranteed to be defined since onSuccess wouldn't have been called if it wasn't
        // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
        queryKey: organizationMemberQueryKeys.list(organizationId!)
      });
    }
  });
};

export type UseResendOrganizationInviteQueryArgs = ApiQueryArgs<{ params: { inviteId: string } }>;

export const useResendOrganizationInvite = () => {
  const organizationId = useSessionOrganizationId();

  return useMutation({
    mutationFn: ({ params: { inviteId } }: UseResendOrganizationInviteQueryArgs) =>
      httpClient.post<void>(`/organizations/${organizationId}/invites/${inviteId}/resend`, {})
  });
};
