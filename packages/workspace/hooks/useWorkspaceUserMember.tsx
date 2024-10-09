import { WorkspaceWithMembers } from '#/packages/workspace/types/Workspace';
import { WorkspaceMember } from '#/packages/workspace/types/WorkspaceMember';
import { useUserQuery } from '#/src/queries/useUserQuery';
import { findUserInMembers } from '#/src/utils/findUserInMembers';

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
