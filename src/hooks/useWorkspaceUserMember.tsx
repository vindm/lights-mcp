import { useMembersQuery } from '#/src/queries/useMembersQuery';
import { useUserQuery } from '#/src/queries/useUserQuery';
import { Workspace } from '#/src/types/Workspace';
import { WorkspaceMember } from '#/src/types/WorkspaceMember';
import { findUserInMembers } from '#/src/utils/findUserInMembers';

export const useWorkspaceUserMember = (props: {
  workspace?: Workspace;
}): { member: WorkspaceMember | undefined; isLoading: boolean } => {
  const { workspace } = props;

  const userQuery = useUserQuery();
  const membersQuery = useMembersQuery(workspace?.id);

  const isLoading = userQuery.isLoading || membersQuery.isLoading;

  const member = findUserInMembers(userQuery.data, membersQuery.data);

  return {
    member,
    isLoading
  };
};
