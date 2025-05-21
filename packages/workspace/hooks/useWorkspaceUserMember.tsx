import { useUserQuery } from '#/packages/user/queries/useUserQuery';
import { findUserInMembers } from '#/packages/user/utils/findUserInMembers';
import { WorkspaceWithMembers } from '#/packages/workspace/types/Workspace';
import { WorkspaceMember } from '#/packages/workspace/types/WorkspaceMember';

export const useWorkspaceUserMember = (props: {
  workspace?: WorkspaceWithMembers;
}): { member: WorkspaceMember | undefined; isLoading: boolean } => {
  const { workspace } = props;

  const userQuery = useUserQuery();
  const isLoading = userQuery.isLoading;

  const member = findUserInMembers(userQuery.data?.user, workspace?.members);

  return {
    member,
    isLoading
  };
};
