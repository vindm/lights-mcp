import { TrashIcon } from '@heroicons/react/24/outline';
import React, { useState } from 'react';
import { NonUndefined } from 'react-hook-form';
import { MenuProps } from '#/packages/ui';
import { IUserInfo, useUserQuery } from '#/packages/user/queries/useUserQuery';
import { WorkspaceMember } from '#/packages/workspace/types/WorkspaceMember';
import { DeleteMemberModal } from '#/packages/workspace-member/components/DeleteMemberModal';
import { MemberSnippetBase } from '../member-snippet-base/MemberSnippetBase';

const getRoleLabel = (roleKey: IUserInfo['user']['role']) => {
  const roleLabelsByKeys: Record<IUserInfo['user']['role'], string> = {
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
  const { data: currentUser } = useUserQuery();
  const [deleteModal, setDeleteModal] = useState(false);

  const roleLabel = user ? getRoleLabel(user.role) : 'loading';

  const menuActions: NonUndefined<MenuProps['items']> = [
    {
      id: 'remove',
      label: 'Remove user',
      icon: TrashIcon,
      onClick: () => setDeleteModal(true)
    }
  ];

  if (isLoading) {
    return <MemberSnippetBase isLoading />;
  }

  if (!user) {
    return null;
  }

  return (
    <>
      {deleteModal && <DeleteMemberModal member={user} onClose={() => setDeleteModal(false)} />}

      <MemberSnippetBase
        user={user}
        renderRole={() => <span className={'text-xs font-medium'}>{roleLabel}</span>}
        currentUserId={currentUser?.user?.id}
        menuActions={menuActions}
        isLoading={isLoading}
        data-email={user.email}
        data-active={currentUser?.user?.id === user.userId}
        data-invited={Boolean(user?.inviteId && !user.accepted)}
      />
    </>
  );
};
