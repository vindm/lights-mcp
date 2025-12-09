import React from 'react';
import { WorkspaceMember } from '#/packages/workspace/types/WorkspaceMember';
import { RemoveWorkspaceMemberModal } from '../remove-workspace-member-modal';
import { RevokeWorkspaceInviteModal } from '../revoke-workspace-invite-modal';
import { useWorkspaceMemberActions } from './useWorkspaceMemberActions';
import { MemberSnippetBase } from '../member-snippet-base/MemberSnippetBase';

const getRoleLabel = (roleKey: WorkspaceMember['role']) => {
  const roleLabelsByKeys: Record<WorkspaceMember['role'], string> = {
    ADMIN: 'Admin',
    USER: 'User',
    GUEST: 'Guest'
  };

  return roleLabelsByKeys[roleKey];
};

export type WorkspaceMemberSnippetProps = {
  user?: WorkspaceMember;
  isLoading?: boolean;
};

export const WorkspaceMemberSnippet = ({
  user,
  isLoading = false
}: WorkspaceMemberSnippetProps) => {
  const { actions, activeActionModal, setActiveActionModal } = useWorkspaceMemberActions({ user });

  const handleModalClose = () => {
    setActiveActionModal(null);
  };

  const roleLabel = user ? getRoleLabel(user.role) : 'loading';

  if (isLoading) {
    return <MemberSnippetBase isLoading />;
  }

  if (!user) {
    return null;
  }

  return (
    <>
      {user.accepted && (
        <RemoveWorkspaceMemberModal
          isOpen={activeActionModal === 'remove-member'}
          member={user}
          onClose={handleModalClose}
        />
      )}

      {!user.accepted && (
        <RevokeWorkspaceInviteModal
          isOpen={activeActionModal === 'revoke-invite'}
          member={user}
          onClose={handleModalClose}
        />
      )}

      <MemberSnippetBase
        user={user}
        renderRole={() => <span className={'text-xs font-medium'}>{roleLabel}</span>}
        actions={{
          label: 'Toggle workspace member actions',
          items: actions
        }}
        isLoading={isLoading}
        data-email={user.email}
        data-invited={!user.accepted}
      />
    </>
  );
};
