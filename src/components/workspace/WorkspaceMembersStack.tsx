import { nanoid } from 'nanoid';
import React from 'react';
import { AvatarInitials, Skeleton, Tooltip, classNames } from '#/packages/ui';
import { Initials } from '#/packages/ui/src/components/Avatar/AvatarInitials';
import { AvatarStack } from '#/packages/ui/src/components/Avatar/AvatarStack';
import { User } from '#/src/components/members/MemberSnippet';
import { IUserInfo } from '#/src/queries/useUserQuery';
import { WorkspaceWithMembers } from '#/src/types/Workspace';
import { WorkspaceMember } from '#/src/types/WorkspaceMember';
import { hashToId } from '#/src/utils/hashToId';

export const WorkspaceMembersStack: React.FC<{
  size?: 'sm' | 'md' | 'lg';
  workspace?: WorkspaceWithMembers;
  isLoading?: boolean;
  hideName?: boolean;
  limit?: number;
}> = (props) => {
  const { size = 'lg', workspace, isLoading, limit = 5, hideName = false } = props;

  const members = workspace?.members || [];
  const acceptedMembers = [
    members[0],
    ...members.slice(1).sort((a) => (a.profilePictureUrl ? -1 : 1))
  ];

  if (!isLoading && acceptedMembers?.length === 1) {
    const tooltipId = nanoid();

    return (
      <>
        <div
          className={classNames('flex gap-2 items-center', hideName ? '' : 'truncate')}
          data-tooltip-id={`avatar-${tooltipId}`}
        >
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

        <Tooltip id={`avatar-${tooltipId}`} positionStrategy={'fixed'}>
          <UserSnippet user={acceptedMembers[0]} />
        </Tooltip>
      </>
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
            .slice(0, limit)
            .reverse()
            .map((user) => (
              <Initials
                key={user.userId}
                className={'outline outline-white shadow-md'}
                size={size}
                id={hashToId(user.userId || user.inviteId)}
                name={[user?.firstName, user?.lastName].filter(Boolean).join(' ') || user.email}
                picture={user?.profilePictureUrl}
                tooltip={<UserSnippet user={user} />}
              />
            ))}
    </AvatarStack>
  );
};

const UserSnippet = (props: { user: WorkspaceMember }) => {
  const { user } = props;
  const name = [user?.firstName, user?.lastName].filter(Boolean).join(' ');
  const email = user?.email;

  const id = hashToId(user?.userId || user?.inviteId);

  return (
    <div className={'flex flex-1 items-center gap-x-4 truncate'}>
      <AvatarInitials
        id={id}
        size={'xl'}
        name={name || email}
        picture={user?.profilePictureUrl}
        className={'border border-white'}
      />
      <div className={'flex flex-col gap-y-0.5 truncate items-start'}>
        <span className={'font-semibold truncate max-w-full text-sm '}>{name || email}</span>
        {name && email ? (
          <span className={'text-xs text-gray-300 truncate max-w-full'}>{email}</span>
        ) : null}
      </div>
    </div>
  );
};
