import React from 'react';
import { AvatarInitials, Skeleton, classNames } from '#/packages/ui';
import { Initials } from '#/packages/ui/src/components/Avatar/AvatarInitials';
import { AvatarStack } from '#/packages/ui/src/components/Avatar/AvatarStack';
import { useMembersQuery } from '#/src/queries/useMembersQuery';
import { Workspace } from '#/src/types/Workspace';
import { hashToId } from '#/src/utils/hashToId';

export const WorkspaceMembersStack: React.FC<{
  workspace?: Workspace;
  isLoading?: boolean;
  limit?: number;
}> = (props) => {
  const { workspace, isLoading, limit = 5 } = props;
  const { data: members, isLoading: isMemberLoading } = useMembersQuery(workspace?.id);

  const acceptedMembers = (members || []).filter((member) => member.accepted).slice(0, limit);

  if (
    !(isMemberLoading || isLoading) &&
    acceptedMembers?.length === 1 &&
    acceptedMembers[0].accepted
  ) {
    return (
      <div className={'flex gap-2 items-center truncate'}>
        <AvatarInitials
          size={'lg'}
          id={hashToId(acceptedMembers[0].userId)}
          name={
            [acceptedMembers[0]?.firstName, acceptedMembers[0]?.lastName]
              .filter(Boolean)
              .join(' ') || acceptedMembers[0].email
          }
        />
        <span className={'text-sm font-medium truncate text-gray-700'}>
          {acceptedMembers[0].firstName || acceptedMembers[0].lastName}
        </span>
      </div>
    );
  }

  if (!(isMemberLoading || isLoading) && acceptedMembers.length === 0) {
    return <span className={'text-sm text-gray-600 italic'}>No members</span>;
  }

  return (
    <AvatarStack
      size={'lg'}
      total={isLoading || isMemberLoading ? undefined : members?.length}
      limit={limit}
    >
      {isMemberLoading || isLoading
        ? new Array(3)
            .fill(0)
            .map((i) => (
              <Skeleton
                key={i}
                size={'lg'}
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
                id={hashToId(user.userId)}
                key={user.userId}
                size={'lg'}
                name={[user?.firstName, user?.lastName].filter(Boolean).join(' ') || user.email}
              />
            ))}
    </AvatarStack>
  );
};
