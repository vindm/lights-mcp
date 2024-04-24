import { EllipsisHorizontalIcon, PaperAirplaneIcon } from '@heroicons/react/20/solid';
import { TrashIcon } from '@heroicons/react/24/outline';
import { FetchUserAttributesOutput } from 'aws-amplify/src/auth';
import React, { useState } from 'react';
import {
  AvatarInitials,
  Button,
  Dropdown,
  DropdownMenu,
  Skeleton,
  classNames
} from '#/packages/ui';
import { useResendInvitation } from '#/src/api/invite';
import { ListItem } from '#/src/components/List/ListItem';
import { WorkspaceMember } from '#/src/types/WorkspaceMember';
import { hashToId } from '#/src/utils/hashToId';
import { DeleteMemberModal } from './DeleteMemberModal';

export const MemberListItem: React.FC<{
  index?: number;
  user?: WorkspaceMember;
  userInfo?: FetchUserAttributesOutput;
  isLoading?: boolean;
}> = (props) => {
  const { index, user, userInfo, isLoading = false } = props;
  const [deleteModal, setDeleteModal] = useState(false);
  const [resendInvite] = useResendInvitation(user?.inviteId);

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
      label: 'Remove user',
      icon: TrashIcon,
      disabled: user?.userId === userInfo?.sub,
      onClick: () => setDeleteModal(true)
    }
  ].filter(Boolean);

  return (
    <ListItem
      index={index}
      className='flex flex-col sm:flex-row sm:items-center relative rounded border border-black/10'
    >
      {deleteModal && <DeleteMemberModal member={user} onClose={() => setDeleteModal(false)} />}

      <div className={'flex flex-1 shrink-1 py-4 px-5 items-center truncate min-w-56'}>
        <User user={user} isLoading={isLoading} />
        <Dropdown
          size={'md'}
          type={'menu'}
          color={'neutral'}
          weight={'ghost'}
          buttonProps={{ noBorder: true, className: 'sm:hidden' }}
          icon={EllipsisHorizontalIcon}
        >
          <DropdownMenu items={dropdown} />
        </Dropdown>
      </div>
      <div className={'flex flex-1 shrink-1 px-4 pb-4 sm:p-4 items-center gap-4 max-sm:flex-wrap'}>
        <Skeleton active={isLoading}>
          <div className={'flex lex-1 items-center min-w-28 '}>
            <MemberStatus user={user} />
          </div>
        </Skeleton>
        <div className={'flex shrink-1 sm:p-4 px-4'}>
          <Skeleton active={isLoading}>
            <div className={'flex shrink-1 items-center min-w-16'}>
              <MemberRole user={user} />
            </div>
          </Skeleton>
        </div>

        {(user?.inviteId && user?.userId !== userInfo?.sub) || dropdown.length ? (
          <div
            className={classNames(
              'flex flex-1 shrink-2 justify-end gap-x-4 items-center min-w-40',
              user?.inviteId && user?.userId !== userInfo?.sub ? '' : 'max-sm:hidden'
            )}
          >
            <Skeleton active={isLoading}>
              {user?.inviteId && user?.userId != userInfo?.sub && (
                <MemberInviteButton user={user} resendInvite={resendInvite} />
              )}
            </Skeleton>
            <Skeleton active={isLoading}>
              <Dropdown
                size={'md'}
                type={'menu'}
                color={'neutral'}
                weight={'ghost'}
                buttonProps={{ noBorder: true, className: 'max-sm:hidden' }}
                icon={EllipsisHorizontalIcon}
              >
                <DropdownMenu items={dropdown} />
              </Dropdown>
            </Skeleton>
          </div>
        ) : null}
      </div>
    </ListItem>
  );
};

const User = (props) => {
  const { user, isLoading } = props;
  const name = [user?.firstName, user?.lastName].filter(Boolean).join(' ');
  const email = user?.email;

  const id = hashToId(user?.userId || user?.inviteId);

  return (
    <div className={'flex flex-1 items-center gap-x-4 truncate'}>
      <Skeleton active={isLoading}>
        <AvatarInitials id={id} size={'lg'} name={name || email} />
      </Skeleton>
      <div className={'flex flex-col gap-y-0.5 truncate items-start'}>
        <Skeleton active={isLoading}>
          <span className={'font-medium truncate'}>
            {name || email || 'placeholder placeholder'}
          </span>
        </Skeleton>
        <Skeleton active={isLoading}>
          <span className={'text-xs text-gray-500 truncate'}>{user?.email || 'placeholder'}</span>
        </Skeleton>
      </div>
    </div>
  );
};
const MemberRole = (props) => {
  const { user } = props;

  return (
    <span className={'text-sm font-medium'}>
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
        color={resendInvite.isError ? 'callout' : 'tertiary'}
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
  const { user } = props;

  return (
    <div
      className={classNames(
        'w-fit rounded py-1 px-2 text-xs whitespace-nowrap font-medium',
        user?.accepted ? 'bg-primary-2' : 'bg-gray-100'
      )}
    >
      {user?.accepted ? 'Active' : 'Pending invite'}
    </div>
  );
};
