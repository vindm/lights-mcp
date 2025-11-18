import React from 'react';
import { WorkspaceMember } from '#/packages/workspace/types/WorkspaceMember';
import { DeleteMemberModal } from '#/packages/workspace-member/components/DeleteMemberModal';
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

  const roleLabel = user ? getRoleLabel(user.role) : 'loading';

  if (isLoading) {
    return <MemberSnippetBase isLoading />;
  }

  if (!user) {
    return null;
  }

  return (
    <>
      {activeActionModal === 'remove-member' && (
        <DeleteMemberModal member={user} onClose={() => setActiveActionModal(null)} />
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
