import { nanoid } from 'nanoid';
import React from 'react';
import { OrganizationWorkspace } from '#/packages/api/organization';
import { AvatarInitials, Skeleton, Tooltip, classNames, hashToId } from '#/packages/ui';
import { Initials } from '#/packages/ui/src/components/Avatar/AvatarInitials';
import { AvatarStack } from '#/packages/ui/src/components/Avatar/AvatarStack';
import { WorkspaceMemberAccepted } from '#/packages/workspace/types/WorkspaceMember';

export const WorkspaceMembersStack: React.FC<{
  size?: 'sm' | 'md' | 'lg';
  workspace?: OrganizationWorkspace;
  isLoading?: boolean;
  hideName?: boolean;
  limit?: number;
}> = (props) => {
  const { size = 'lg', workspace, isLoading, limit = 5, hideName = false } = props;

  const sampleMembers = workspace?.sampleMembers || [];

  if (!isLoading && sampleMembers.length === 1) {
    const firstSampleMember = sampleMembers[0];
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
            id={hashToId(firstSampleMember.memberId)}
            name={`${firstSampleMember.firstName} ${firstSampleMember.lastName}`}
            picture={firstSampleMember.profilePictureUrl}
          />
          {hideName ? null : (
            <span className={'text-sm font-medium truncate'}>
              {`${firstSampleMember.firstName} ${firstSampleMember.lastName}`}
            </span>
          )}
        </div>

        <Tooltip id={`avatar-${tooltipId}`} positionStrategy={'fixed'}>
          <UserSnippet user={firstSampleMember} />
        </Tooltip>
      </>
    );
  }

  if (!isLoading && !sampleMembers?.length) {
    return <span className={'text-xs text-gray-600 italic'}>No members</span>;
  }

  return (
    <AvatarStack
      size={size}
      total={isLoading ? undefined : (workspace?.memberCount || 0) - (sampleMembers?.length || 0)}
      limit={limit}
    >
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
                className={'rounded-full bg-gray-300'}
              />
            ))
        : sampleMembers
            .slice(0, limit)
            .reverse()
            .map((member) => (
              <Initials
                key={member.memberId}
                className={'outline outline-white shadow-md'}
                size={size}
                id={hashToId(member.memberId)}
                name={[member?.firstName, member?.lastName].filter(Boolean).join(' ')}
                picture={member?.profilePictureUrl}
              />
            ))}
    </AvatarStack>
  );
};

const UserSnippet = (props: { user: WorkspaceMemberAccepted }) => {
  const { user } = props;
  const name = [user?.firstName, user?.lastName].filter(Boolean).join(' ');
  const email = user?.email;

  const id = hashToId(user?.memberId);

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
        <span className={'font-medium truncate max-w-full text-sm '}>{name || email}</span>
        {name && email ? (
          <span className={'text-xs text-gray-300 truncate max-w-full'}>{email}</span>
        ) : null}
      </div>
    </div>
  );
};
