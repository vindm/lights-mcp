import { EllipsisHorizontalIcon } from '@heroicons/react/20/solid';
import React, { useMemo } from 'react';
import { NonUndefined } from 'react-hook-form';
import {
  AvatarInitials,
  Badge,
  Dropdown,
  DropdownMenu,
  MenuProps,
  Skeleton,
  hashToId
} from '#/packages/ui';
import { Snippet } from '#/src/components/Snippet';

type ActionsDropdownProps = {
  items: NonUndefined<MenuProps['items']>;
  actionLabel: string;
  ['data-test-id']?: string;
};

const ActionsDropdown = ({
  items,
  actionLabel,
  ['data-test-id']: testId
}: ActionsDropdownProps) => (
  <Dropdown
    size='md'
    type='menu'
    color='neutral'
    weight='ghost'
    buttonProps={{
      noBorder: true,
      ['data-test-id']: testId,
      ['aria-label']: actionLabel
    }}
    icon={EllipsisHorizontalIcon}
    actions={[]}
  >
    <DropdownMenu items={items} />
  </Dropdown>
);

export type MemberSnippetBaseProps = {
  user?: {
    email: string;
  } & (
    | {
        // Pending member
        accepted: false;
        inviteId: string;
      }
    | {
        // Accepted member
        firstName: string;
        lastName: string;
        profilePictureUrl: string;
        accepted: true;
        userId: string;
      }
  );
  renderRole?: () => React.ReactNode;
  renderWorkspaces?: () => React.ReactNode;
  actions?: {
    label: string;
    items: NonUndefined<MenuProps['items']>;
  };
  isLoading?: boolean;
  ['data-email']?: string;
  ['data-active']?: boolean;
  ['data-invited']?: boolean;
};

export const MemberSnippetBase = ({
  user,
  renderWorkspaces,
  renderRole,
  actions = {
    label: 'Toggle member actions',
    items: []
  },
  isLoading = false,
  ...rest
}: MemberSnippetBaseProps) => {
  const getFullName = (): string => {
    if (!user) {
      return '';
    }

    if (user.accepted) {
      return [user.firstName, user.lastName].filter(Boolean).join(' ');
    }

    return user.email;
  };

  const avatar = useMemo((): { id?: number; title?: string; picture?: string } => {
    if (!user) {
      return {};
    }

    if (user.accepted) {
      return {
        id: hashToId(user.userId),
        title: [user.firstName, user.lastName].filter(Boolean).join(' '),
        picture: user.profilePictureUrl
      };
    }

    return {
      id: hashToId(user.inviteId),
      title: user.email
    };
  }, [user]);

  const statusLabel = user?.accepted ? 'Active' : 'Pending';
  const statusColor = user?.accepted ? 'constructive' : 'callout';

  return (
    <Snippet className='flex flex-col sm:flex-row sm:items-center relative rounded' {...rest}>
      <div className='flex flex-1 shrink-1 py-4 px-5 items-center truncate min-w-56 min-h-[70px]'>
        <div className='flex flex-1 items-center gap-x-4 truncate'>
          <Skeleton active={isLoading}>
            <AvatarInitials size='lg' id={avatar.id} name={avatar.title} picture={avatar.picture} />
          </Skeleton>

          <div className='flex flex-col gap-y-0.5 truncate items-start'>
            <Skeleton active={isLoading}>
              <span className='font-medium truncate max-w-full text-sm'>
                {isLoading ? '............................' : getFullName()}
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
            {isLoading ? (
              '......'
            ) : actions.items.length > 0 ? (
              <ActionsDropdown items={actions.items} actionLabel={actions.label} />
            ) : null}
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
              ) : actions.items.length > 0 ? (
                <ActionsDropdown
                  items={actions.items}
                  actionLabel={actions.label}
                  data-test-id='action-btn'
                />
              ) : null}
            </div>
          </Skeleton>
        </div>
      </div>
    </Snippet>
  );
};
