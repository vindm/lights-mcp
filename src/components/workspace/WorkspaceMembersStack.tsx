import React from 'react';
import { AvatarInitials, Skeleton, classNames } from '#/packages/ui';
import { AvatarStack } from '#/packages/ui/src/components/Avatar/AvatarStack';
import { WorkspaceWithMembers } from '#/src/types/Workspace';
import { hashToId } from '#/src/utils/hashToId';

export const WorkspaceMembersStack: React.FC<{
  size?: 'sm' | 'md' | 'lg';
  workspace?: WorkspaceWithMembers;
  isLoading?: boolean;
  hideName?: boolean;
  limit?: number;
}> = (props) => {
  const { size = 'lg', workspace, isLoading, limit = 5, hideName = false } = props;
  const acceptedMembers = workspace?.members.slice(0, limit);

  if (!isLoading && acceptedMembers?.length === 1) {
    return (
      <div className={classNames('flex gap-2 items-center', hideName ? '' : 'truncate')}>
        <AvatarInitials
          className={'outline outline-white shadow-md'}
          size={size}
          id={hashToId(acceptedMembers[0].userId || acceptedMembers[0].inviteId)}
          name={
            [acceptedMembers[0]?.firstName, acceptedMembers[0]?.lastName]
              .filter(Boolean)
              .join(' ') || acceptedMembers[0].email
          }
          picture={acceptedMembers[0]?.profilePictureUrl}
        />
        {hideName ? null : (
          <span className={'text-sm font-medium truncate'}>
            {acceptedMembers[0].firstName || acceptedMembers[0].lastName}
          </span>
        )}
      </div>
    );
  }

  if (!isLoading && !acceptedMembers?.length) {
    return <span className={'text-xs text-gray-600 italic'}>No members</span>;
  }

  return (
    <AvatarStack size={size} total={isLoading ? undefined : acceptedMembers?.length} limit={limit}>
      {isLoading
        ? new Array(3)
            .fill(0)
            .map((i) => (
              <Skeleton
                key={i}
                size={size}
                wFull
                hFull
                active
                className={classNames('rounded-full bg-gray-300')}
              />
            ))
        : acceptedMembers
            ?.reverse()
            .map((user) => (
              <AvatarInitials
                key={user.userId}
                className={'outline outline-white shadow-md'}
                size={size}
                id={hashToId(user.userId || user.inviteId)}
                name={[user?.firstName, user?.lastName].filter(Boolean).join(' ') || user.email}
                picture={user?.profilePictureUrl}
              />
            ))}
    </AvatarStack>
  );
};
