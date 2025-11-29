import { OrganizationWorkspace } from '#/packages/api/organization';
import { IUserInfo } from '#/packages/user/queries/useUserQuery';
import { findUserInMembers } from '#/packages/user/utils/findUserInMembers';
import { WorkspaceWithMembers } from '#/packages/workspace/types/Workspace';
import { WorkspaceInvite } from '#/packages/workspace/types/WorkspaceInvite';
import { WorkspaceMemberAccepted } from '#/packages/workspace/types/WorkspaceMember';

export interface TransformWorkspaceOptions {
  workspace: WorkspaceWithMembers;
  workspaceInvite?: WorkspaceInvite;
  user?: IUserInfo['user'];
}

// this helper is used as a temporary solution to produce a unified workspace data structure
// for legacy (non-organization) and new workspaces that belong to an organization.
// once the organization release (including migration of existing workspaces) is complete, this helper should be removed
// in favour of using the useReadOrganizationWorkspaces hook.
export function transformToOrganizationWorkspace({
  workspace,
  workspaceInvite,
  user
}: TransformWorkspaceOptions): OrganizationWorkspace {
  const { members, ...workspaceWithoutMembers } = workspace;

  const result: OrganizationWorkspace = {
    ...workspaceWithoutMembers
  };

  if (workspaceInvite) {
    result.invite = {
      id: workspaceInvite.id,
      fromName: workspaceInvite.fromName
    };
  }

  if (members) {
    result.memberCount = members.length;

    const sampleMembers: WorkspaceMemberAccepted[] = [];
    const usedIndices = new Set<number>();

    // Add first member if it exists
    if (members.length > 0) {
      sampleMembers.push(members[0]);
      usedIndices.add(0);
    }

    // Add members with profile pictures (up to 4 more)
    for (let i = 1; i < members.length && sampleMembers.length < 5; i++) {
      if (members[i].profilePictureUrl && !usedIndices.has(i)) {
        sampleMembers.push(members[i]);
        usedIndices.add(i);
      }
    }

    // Fill remaining slots with any members
    for (let i = 1; i < members.length && sampleMembers.length < 5; i++) {
      if (!usedIndices.has(i)) {
        sampleMembers.push(members[i]);
        usedIndices.add(i);
      }
    }

    result.sampleMembers = sampleMembers;
  }

  if (user && members) {
    const member = findUserInMembers(user, members) as WorkspaceMemberAccepted;

    if (member) {
      result.membership = {
        memberId: member.memberId
      };
    }
  }

  return result;
}
