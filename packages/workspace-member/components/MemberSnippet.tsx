import { EllipsisHorizontalIcon, PaperAirplaneIcon } from '@heroicons/react/20/solid';
import { TrashIcon } from '@heroicons/react/24/outline';
import { FetchUserAttributesOutput } from 'aws-amplify/src/auth';
import React, { useState } from 'react';
import {
  AvatarInitials,
  Badge,
  Button,
  Dropdown,
  DropdownMenu,
  Skeleton,
  classNames,
  hashToId
} from '#/packages/ui';
import { WorkspaceMember } from '#/packages/workspace/types/WorkspaceMember';
import { useResendInvitationMutation } from '#/packages/workspace-member/queries/useResendInvitationMutation';
import { Snippet } from '#/src/components/List/Snippet';
import { IUserInfo, useUserQuery } from '#/src/queries/useUserQuery';
import { DeleteMemberModal } from './DeleteMemberModal';

export const MemberSnippet: React.FC<{
  index?: number;
  user?: WorkspaceMember;
  userInfo?: FetchUserAttributesOutput;
  isLoading?: boolean;
}> = (props) => {
  const { index, user, userInfo, isLoading = false } = props;
  const [deleteModal, setDeleteModal] = useState(false);
  const [resendInvite] = useResendInvitationMutation(user?.inviteId);

  const { data: currentUser } = useUserQuery();
  const isCurrentUser = currentUser?.sub === user?.userId;

  const dropdown = [
    user?.accepted
      ? null
      : {
          id: 'reinvite',
          label: 'Resend invite',
          icon: PaperAirplaneIcon,
          onClick: () => {
            resendInvite.mutate();
          }
        },

    {
      id: 'remove',
      buttonProps: {
        tip: isCurrentUser
          ? {
              content: `You can't leave Current workspace`,
              positionStrategy: 'fixed'
            }
          : null
      },
      label: isCurrentUser ? 'Leave workspace' : 'Remove user',
      icon: TrashIcon,
      disabled: isCurrentUser,
      onClick: () => setDeleteModal(true)
    }
  ].filter(Boolean);

  return (
    <Snippet
      key={user?.userId}
      color={
        currentUser &&
        user &&
        (currentUser?.sub === user?.userId ? 'neutral' : !user?.accepted ? 'callout' : undefined)
      }
      data-email={user?.email}
      data-active={currentUser?.sub === user?.userId}
      data-invited={user?.inviteId && !user.accepted}
      className={classNames('flex flex-col sm:flex-row sm:items-center relative rounded')}
    >
      {deleteModal && user && (
        <DeleteMemberModal member={user} onClose={() => setDeleteModal(false)} />
      )}

      <div className={'flex flex-1 shrink-1 py-4 px-5 items-center truncate min-w-56 min-h-[70px]'}>
        <User user={user} isLoading={isLoading} />
        <Dropdown
          size={'md'}
          type={'menu'}
          color={'neutral'}
          weight={'ghost'}
          buttonProps={{
            noBorder: true,
            className: 'sm:hidden',
            ['data-test-id']: 'sm-action-btn'
          }}
          icon={EllipsisHorizontalIcon}
        >
          <DropdownMenu items={dropdown} />
        </Dropdown>
      </div>
      <div
        className={
          'flex flex-1 shrink-1 px-4 pb-4 sm:p-4 items-center gap-4 max-sm:flex-wrap max-sm:flex-reverse'
        }
      >
        <Skeleton active={isLoading}>
          <div className={'flex flex-1 items-center min-w-20'}>
            <MemberStatus user={user} currentUser={currentUser} />
          </div>
        </Skeleton>
        <Skeleton active={isLoading}>
          <div className={'flex flex-1 items-center min-w-20'}>
            <MemberRole user={user} />
          </div>
        </Skeleton>
        <div
          className={classNames(
            'flex flex-1 shrink-2 justify-end gap-x-4 items-center min-w-[100px] sm:min-w-[150px]'
          )}
        >
          <Skeleton active={isLoading}>
            <div className={'flex'}>
              {user?.inviteId && user?.userId != userInfo?.sub && (
                <MemberInviteButton user={user} resendInvite={resendInvite} />
              )}
            </div>
          </Skeleton>
          <Skeleton active={isLoading}>
            <Dropdown
              size={'md'}
              type={'menu'}
              color={'neutral'}
              weight={'ghost'}
              buttonProps={{
                noBorder: true,
                className: 'max-sm:hidden',
                ['data-test-id']: 'action-btn'
              }}
              icon={EllipsisHorizontalIcon}
            >
              <DropdownMenu items={dropdown} />
            </Dropdown>
          </Skeleton>
        </div>
      </div>
    </Snippet>
  );
};

export const User = (props: { user: IUserInfo['user'] }) => {
  const { user, isLoading = false } = props;
  const name = [user?.firstName, user?.lastName].filter(Boolean).join(' ');
  const email = user?.email;

  const id = hashToId(user?.id || user?.userId || user?.inviteId);

  return (
    <div className={'flex flex-1 items-center gap-x-4 truncate'}>
      <Skeleton active={isLoading}>
        <AvatarInitials
          id={id}
          size={'lg'}
          name={name || email}
          picture={user?.profilePictureUrl}
        />
      </Skeleton>
      <div className={'flex flex-col gap-y-0.5 truncate items-start'}>
        <Skeleton active={isLoading}>
          <span className={'font-semibold truncate max-w-full text-sm '}>
            {name || email || 'placeholder placeholder'}
          </span>
        </Skeleton>
        <Skeleton active={isLoading}>
          <span className={'text-xs text-gray-500 truncate max-w-full'}>
            {user?.email || 'placeholder'}
          </span>
        </Skeleton>
      </div>
    </div>
  );
};
const MemberRole = (props) => {
  const { user } = props;

  return (
    <span className={'text-xs font-semibold'}>
      {
        {
          ADMIN: 'Admin'
        }[user?.role]
      }
    </span>
  );
};
const MemberInviteButton = (props) => {
  const { resendInvite } = props;

  return (
    <div className={'flex items-center'}>
      <Button
        isLoading={resendInvite.isPending}
        color={resendInvite.isError ? 'callout' : 'secondary'}
        weight={'outline'}
        onClick={() => resendInvite.mutate()}
      >
        {resendInvite.isSuccess
          ? 'Invite sent'
          : resendInvite.isError
            ? 'Error'
            : resendInvite.isPending
              ? 'Sending...'
              : 'Resend invite'}
      </Button>
    </div>
  );
};

const MemberStatus = (props) => {
  const { user, currentUser } = props;

  return (
    <Badge
      color={
        user?.userId === currentUser?.sub ? 'primary' : !user?.accepted ? 'callout' : 'neutral'
      }
    >
      {user?.userId === currentUser?.sub ? 'You' : user?.accepted ? 'Active' : 'Pending'}
    </Badge>
  );
};
