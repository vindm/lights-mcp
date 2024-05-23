import { useUserQuery } from '#/src/queries/useUserQuery';
import { WorkspaceWithMembers } from '#/src/types/Workspace';
import { WorkspaceMember } from '#/src/types/WorkspaceMember';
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
