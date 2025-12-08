import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Role } from '#/packages/permissions/permissions';
import { Workspace } from '#/packages/workspace/types/Workspace';
import { getMembersQueryKey } from '#/packages/workspace-member/queries/useMembersQuery';
import httpClient from '#/src/libs/api/backendHttpClient';
import {
  useSessionOrganizationId,
  useSessionWorkspaceId
} from '#/src/libs/session/workspace/useWorkspace';
import { ApiQueryArgs } from '../lib/api-type-utils';
import {
  OptimisticMutationContext,
  createOptimisticMutationHandlers
} from '../lib/optimistic-update.helper';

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

type UseDeleteOrganizationMemberQueryArgs = ApiQueryArgs<{ params: { memberId: string } }>;

export const useDeleteOrganizationMember = () => {
  const organizationId = useSessionOrganizationId();

  return useMutation({
    mutationFn: ({ params: { memberId } }: UseDeleteOrganizationMemberQueryArgs) =>
      httpClient.del<void>(`/organizations/${organizationId}/members/${memberId}`)
  });
};

type UseDeleteOrganizationInviteQueryArgs = ApiQueryArgs<{ params: { inviteId: string } }>;

export const useDeleteOrganizationInvite = () => {
  const queryClient = useQueryClient();
  const organizationId = useSessionOrganizationId();
  const workspaceId = useSessionWorkspaceId();

  return useMutation({
    mutationFn: ({ params: { inviteId } }: UseDeleteOrganizationInviteQueryArgs) =>
      httpClient.del<void>(`/organizations/${organizationId}/invites/${inviteId}`),
    onSuccess: () => {
      queryClient.invalidateQueries({
        // organizationId and workspaceId are guaranteed to be defined since onSuccess wouldn't have been called if they were not
        // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
        queryKey: organizationMemberQueryKeys.list(organizationId!)
      });
      queryClient.invalidateQueries({
        // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
        queryKey: getMembersQueryKey(workspaceId!)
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

type UseUpdateOrganizationMemberRoleQueryArgs = ApiQueryArgs<{
  params: { userId: string };
  payload: { role: Role };
}>;

export const useUpdateOrganizationMemberRole = () => {
  const organizationId = useSessionOrganizationId();
  const queryClient = useQueryClient();

  const optimisticHandlers = createOptimisticMutationHandlers<
    UseReadOrganizationMembersResponse,
    UseUpdateOrganizationMemberRoleQueryArgs
  >({
    queryClient,
    // organizationId is guaranteed to be defined since optimisticHandlers wouldn't have been called if it wasn't
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    getQueryKey: () => organizationMemberQueryKeys.list(organizationId!),
    updateQueryData: (members, { params: { userId }, payload }) => {
      if (!members) {
        return members;
      }

      return members.map((member) =>
        member.accepted && member.userId === userId ? { ...member, role: payload.role } : member
      );
    }
  });

  return useMutation<
    void,
    unknown,
    UseUpdateOrganizationMemberRoleQueryArgs,
    OptimisticMutationContext<UseReadOrganizationMembersResponse>
  >({
    mutationFn: ({ params: { userId }, payload }) =>
      httpClient.patch<void>(`/organizations/${organizationId}/members/${userId}`, payload),
    onMutate: optimisticHandlers.onMutate,
    onError: optimisticHandlers.onError,
    onSuccess: () => {
      queryClient.invalidateQueries({
        // organizationId is guaranteed to be defined since onSuccess wouldn't have been called if it wasn't
        // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
        queryKey: organizationMemberQueryKeys.list(organizationId!)
      });
    }
  });
};

type UseUpdateOrganizationInviteRoleQueryArgs = ApiQueryArgs<{
  params: { inviteId: string };
  payload: { role: Role };
}>;

export const useUpdateOrganizationInviteRole = () => {
  const organizationId = useSessionOrganizationId();
  const queryClient = useQueryClient();

  const optimisticHandlers = createOptimisticMutationHandlers<
    UseReadOrganizationMembersResponse,
    UseUpdateOrganizationInviteRoleQueryArgs
  >({
    queryClient,
    // organizationId is guaranteed to be defined since optimisticHandlers wouldn't have been called if it wasn't
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    getQueryKey: () => organizationMemberQueryKeys.list(organizationId!),
    updateQueryData: (members, { params: { inviteId }, payload }) => {
      if (!members) {
        return members;
      }

      return members.map((member) =>
        !member.accepted && member.inviteId === inviteId
          ? { ...member, role: payload.role }
          : member
      );
    }
  });

  return useMutation<
    void,
    unknown,
    UseUpdateOrganizationInviteRoleQueryArgs,
    OptimisticMutationContext<UseReadOrganizationMembersResponse>
  >({
    mutationFn: ({ params: { inviteId }, payload }) =>
      httpClient.patch<void>(`/organizations/${organizationId}/invites/${inviteId}`, payload),
    onMutate: optimisticHandlers.onMutate,
    onError: optimisticHandlers.onError,
    onSuccess: () => {
      queryClient.invalidateQueries({
        // organizationId is guaranteed to be defined since onSuccess wouldn't have been called if it wasn't
        // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
        queryKey: organizationMemberQueryKeys.list(organizationId!)
      });
    }
  });
};

export type InviteOrganizationMemberRequest = {
  email: string;
  role: Role;
  workspaceIds: string[];
};

export type InviteOrganizationMemberResponse = {
  invites: {
    email: string;
    workspaceIds: string[];
    role: Role;
    from: string;
    isEmailSent: boolean;
    error?: string;
  }[];
  summary: {
    totalInvites: number;
    emailsSent: number;
    emailsFailed: number;
  };
};

export type UseInviteOrganizationMembersResponse = InviteOrganizationMemberResponse;

type UseInviteOrganizationMembersQueryArgs = ApiQueryArgs<{
  payload: InviteOrganizationMemberRequest[];
}>;

export const useInviteOrganizationMembers = () => {
  const organizationId = useSessionOrganizationId();
  const workspaceId = useSessionWorkspaceId();
  const queryClient = useQueryClient();

  return useMutation<
    UseInviteOrganizationMembersResponse,
    unknown,
    UseInviteOrganizationMembersQueryArgs
  >({
    mutationFn: ({ payload }) =>
      httpClient.post<UseInviteOrganizationMembersResponse>(
        `/organizations/${organizationId}/invites`,
        payload
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({
        // organizationId and workspaceId are guaranteed to be defined since onSuccess wouldn't have been called if they were not
        // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
        queryKey: organizationMemberQueryKeys.list(organizationId!)
      });
      queryClient.invalidateQueries({
        // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
        queryKey: getMembersQueryKey(workspaceId!)
      });
    }
  });
};
