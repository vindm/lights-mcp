import { useQuery } from '@tanstack/react-query';
import { Workspace } from '#/packages/workspace/types/Workspace';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useSessionOrganizationId } from '#/src/libs/session/workspace/useWorkspace';

const organizationMemberQueryKeys = {
  list: (organizationId: string) => ['organization-members', organizationId] as const
};

export type UseReadOrganizationMembersResponse = {
  firstName?: string;
  lastName?: string;
  email: string;
  profilePictureUrl?: string;
  memberId?: string;
  userId?: string;
  inviteId?: string;
  accepted?: boolean;
  role: 'ADMIN' | 'USER' | 'GUEST';
  workspaces: Pick<Workspace, 'id' | 'name'>[];
}[];

export type OrganizationMember = UseReadOrganizationMembersResponse[number];

export const useReadOrganizationMembers = () => {
  const organizationId = useSessionOrganizationId();

  return useQuery({
    queryKey: organizationMemberQueryKeys.list(organizationId!),
    queryFn: () =>
      httpClient.get<UseReadOrganizationMembersResponse>(
        `/organizations/${organizationId}/members`
      ),
    enabled: !!organizationId
  });
};
