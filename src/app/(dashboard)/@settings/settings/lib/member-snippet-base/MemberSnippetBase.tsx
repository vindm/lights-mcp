import { EllipsisHorizontalIcon } from '@heroicons/react/20/solid';
import { PaperAirplaneIcon } from '@heroicons/react/24/outline';
import React, { useMemo } from 'react';
import { NonUndefined } from 'react-hook-form';
import { OrganizationMember } from '#/packages/api/organization';
import {
  AvatarInitials,
  Badge,
  Dropdown,
  DropdownMenu,
  MenuProps,
  Skeleton,
  hashToId
} from '#/packages/ui';
import { WorkspaceMember } from '#/packages/workspace/types/WorkspaceMember';
import { useResendInvitationMutation } from '#/packages/workspace-member/queries/useResendInvitationMutation';
import { Snippet } from '#/src/components/Snippet';

type ActionsDropdownProps = {
  items: NonUndefined<MenuProps['items']>;
  ['data-test-id']?: string;
};

const ActionsDropdown = ({ items, ['data-test-id']: testId }: ActionsDropdownProps) => (
  <Dropdown
    size='md'
    type='menu'
    color='neutral'
    weight='ghost'
    buttonProps={{
      noBorder: true,
      ['data-test-id']: testId,
      ['aria-label']: 'Toggle workspace member actions'
    }}
    icon={EllipsisHorizontalIcon}
    actions={[]}
  >
    <DropdownMenu items={items} />
  </Dropdown>
);

export type MemberSnippetBaseProps = {
  user?: WorkspaceMember | OrganizationMember;
  currentUserId?: string;
  renderRole?: () => React.ReactNode;
  renderWorkspaces?: () => React.ReactNode;
  menuActions?: NonUndefined<MenuProps['items']>;
  isLoading?: boolean;
  ['data-email']?: string;
  ['data-active']?: boolean;
  ['data-invited']?: boolean;
};

export const MemberSnippetBase = ({
  user,
  currentUserId,
  renderWorkspaces,
  renderRole,
  menuActions = [],
  isLoading = false,
  ...rest
}: MemberSnippetBaseProps) => {
  const [resendInvite] = useResendInvitationMutation(user?.inviteId);

  const fullName = [user?.firstName, user?.lastName].filter(Boolean).join(' ');
  const email = user?.email;
  const idToGenerateAvaratBgColor = hashToId(user?.userId || user?.email);

  const isCurrentUser = currentUserId === user?.userId;

  const getStatusLabel = (): 'Active' | 'Pending' => {
    return user?.accepted ? 'Active' : 'Pending';
  };

  const getStatusColor = (): 'constructive' | 'callout' => {
    return isCurrentUser || user?.accepted ? 'constructive' : 'callout';
  };

  const statusLabel = getStatusLabel();
  const statusColor = getStatusColor();

  const internalMenuItems: MemberSnippetBaseProps['menuActions'] = useMemo(() => {
    const items: MemberSnippetBaseProps['menuActions'] = [];

    if (statusLabel === 'Pending') {
      items.push({
        id: 'resend-invite',
        label: 'Resend invite',
        icon: PaperAirplaneIcon,
        iconProps: { className: '-rotate-45' },
        onClick: () => resendInvite.mutate()
      });
    }

    return items;
  }, [statusLabel, resendInvite]);

  const allMenuActions = useMemo(
    () => [...internalMenuItems, ...menuActions],
    [internalMenuItems, menuActions]
  );

  return (
    <Snippet className='flex flex-col sm:flex-row sm:items-center relative rounded' {...rest}>
      <div className='flex flex-1 shrink-1 py-4 px-5 items-center truncate min-w-56 min-h-[70px]'>
        <div className='flex flex-1 items-center gap-x-4 truncate'>
          <Skeleton active={isLoading}>
            <AvatarInitials
              id={idToGenerateAvaratBgColor}
              size='lg'
              name={fullName || email}
              picture={user?.profilePictureUrl}
            />
          </Skeleton>

          <div className='flex flex-col gap-y-0.5 truncate items-start'>
            <Skeleton active={isLoading}>
              <span className='font-medium truncate max-w-full text-sm'>
                {isLoading ? '............................' : fullName || email}
              </span>
            </Skeleton>

            <Skeleton active={isLoading}>
              <span className='text-xs text-gray-500 truncate max-w-full'>
                {isLoading ? '.......' : user?.email}
              </span>
            </Skeleton>
          </div>
        </div>

        <Skeleton active={isLoading} className='sm:hidden'>
          <div className='sm:hidden'>
            {isLoading ? '......' : <ActionsDropdown items={allMenuActions} />}
          </div>
        </Skeleton>
      </div>

      <div className='flex flex-1 shrink-1 px-4 pb-4 sm:p-4 items-center gap-4 max-sm:flex-wrap max-sm:flex-reverse'>
        <Skeleton active={isLoading}>
          <div className='flex flex-1 items-center min-w-20'>
            <Badge color={statusColor} className='rounded-full'>
              {isLoading ? '.......' : statusLabel}
            </Badge>
          </div>
        </Skeleton>

        <Skeleton active={isLoading}>
          <div className='flex flex-1 items-center'>
            {isLoading ? '...........' : renderWorkspaces?.()}
          </div>
        </Skeleton>

        <Skeleton active={isLoading}>
          <div className='flex flex-1 items-center'>
            {isLoading ? '...........' : renderRole?.()}
          </div>
        </Skeleton>

        <div className='flex flex-1 shrink-2 justify-end gap-x-4 items-center min-w-[100px] lg:min-w-10'>
          <Skeleton active={isLoading}>
            <div className='max-sm:hidden'>
              {isLoading ? (
                '......'
              ) : (
                <ActionsDropdown items={allMenuActions} data-test-id='action-btn' />
              )}
            </div>
          </Skeleton>
        </div>
      </div>
    </Snippet>
  );
};
