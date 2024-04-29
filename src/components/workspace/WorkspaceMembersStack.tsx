import React from 'react';
import { AvatarInitials, Skeleton, classNames } from '#/packages/ui';
import { Initials } from '#/packages/ui/src/components/Avatar/AvatarInitials';
import { AvatarStack } from '#/packages/ui/src/components/Avatar/AvatarStack';
import { useMembersQuery } from '#/src/queries/useMembersQuery';
import { Workspace } from '#/src/types/Workspace';
import { hashToId } from '#/src/utils/hashToId';

export const WorkspaceMembersStack: React.FC<{
  size?: string;
  workspace?: Workspace;
  isLoading?: boolean;
  limit?: number;
}> = (props) => {
  const { size = 'lg', workspace, isLoading, limit = 5, hideName } = props;
  const { data: members, isLoading: isMemberLoading } = useMembersQuery(workspace?.id);

  const acceptedMembers = (members || []).slice(0, limit);

  if (!(isMemberLoading || isLoading) && acceptedMembers?.length === 1) {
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
        />
        {hideName ? null : (
          <span className={'text-sm font-medium truncate'}>
            {acceptedMembers[0].firstName || acceptedMembers[0].lastName}
          </span>
        )}
      </div>
    );
  }

  if (!(isMemberLoading || isLoading) && acceptedMembers.length === 0) {
    return <span className={'text-xs text-gray-600 italic'}>No members</span>;
  }

  return (
    <AvatarStack
      size={size}
      total={isLoading || isMemberLoading ? undefined : members?.length}
      limit={limit}
    >
      {isMemberLoading || isLoading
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
              <Initials
                id={hashToId(user.userId || user.inviteId)}
                key={user.userId}
                size={size}
                name={[user?.firstName, user?.lastName].filter(Boolean).join(' ') || user.email}
              />
            ))}
    </AvatarStack>
  );
};
