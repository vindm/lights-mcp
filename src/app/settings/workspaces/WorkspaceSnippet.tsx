import { EllipsisHorizontalIcon } from '@heroicons/react/20/solid';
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
import { useAcceptInvite } from '#/src/api/invite';
import { WorkspaceAdsAccountsStack } from '#/src/app/settings/workspaces/WorkspaceAdsAccountsStack';
import { WorkspaceMembersStack } from '#/src/app/settings/workspaces/WorkspaceMembersStack';
import { DeleteWorkspaceModal } from '#/src/components/workspace/DeleteWorkspaceModal';
import { Workspace } from '#/src/types/Workspace';
import { hashToId } from '#/src/utils/hashToId';

export const WorkspaceSnippet: React.FC<{
  index?: number;
  user?: Workspace;
  userInfo?: FetchUserAttributesOutput;
  isLoading?: boolean;
}> = (props) => {
  const { index, workspace, workspaceInvite, isLoading = false } = props;
  const [deleteModal, setDeleteModal] = useState(false);

  const dropdown = [
    workspaceInvite
      ? {
          id: 'leave',
          label: 'Reject invite',
          icon: TrashIcon,
          onClick: () => setDeleteModal(true)
        }
      : {
          id: 'leave',
          label: 'Leave workspace',
          icon: TrashIcon,
          onClick: () => setDeleteModal(true)
        }
  ].filter(Boolean);

  return (
    <div
      className={classNames(
        'relative flex flex-col md:flex-row md:items-center relative rounded border border-black/10',
        workspaceInvite ? 'bg-gray-50' : ''
      )}
    >
      {deleteModal && (
        <DeleteWorkspaceModal workspace={workspace} onClose={() => setDeleteModal(false)} />
      )}

      <div
        className={
          'flex flex-1 shrink-1 basis-1/4 px-5 items-center truncate min-w-56 min-h-[74px]'
        }
      >
        <WorkspaceInfo workspace={workspace} isLoading={isLoading} />
        <Dropdown
          size={'md'}
          type={'menu'}
          color={'neutral'}
          weight={'ghost'}
          buttonProps={{ noBorder: true, className: 'md:hidden' }}
          icon={EllipsisHorizontalIcon}
        >
          <DropdownMenu items={dropdown} />
        </Dropdown>
      </div>

      <div className={'flex flex-1 shrink-1 px-4 pb-4 md:p-4 items-center min-w-36'}>
        <WorkspaceMembersStack workspace={workspace} isLoading={isLoading} />
      </div>

      <div
        className={classNames(
          'flex flex-1 justify-end gap-x-4 px-4 items-center min-w-[100px] md:min-w-[150px]'
        )}
      >
        <Skeleton active={isLoading}>
          <div className={'flex flex-1 items-center min-w-16'}>
            <WorkspaceState workspace={workspace} workspaceInvite={workspaceInvite} />
          </div>
        </Skeleton>
      </div>

      <div className={'flex flex-1 shrink-1 p-4 items-center'}>
        {workspaceInvite ? (
          <Skeleton active={isLoading}>
            <div className={'flex flex-1 items-center min-w-16'}>
              {workspaceInvite && <WorkspaceInviteButton invite={workspaceInvite} />}
            </div>
          </Skeleton>
        ) : (
          <Skeleton active={isLoading}>
            <div className={'flex flex-1 items-center min-w-16'}>
              <WorkspaceAdsAccountsStack workspace={workspace} />
            </div>
          </Skeleton>
        )}
      </div>

      <div className={'flex shrink-0 grow-0 px-2'}>
        <Skeleton active={isLoading}>
          <Dropdown
            size={'md'}
            type={'menu'}
            color={'neutral'}
            weight={'ghost'}
            buttonProps={{ noBorder: true, className: 'max-md:hidden' }}
            icon={EllipsisHorizontalIcon}
          >
            <DropdownMenu items={dropdown} />
          </Dropdown>
        </Skeleton>
      </div>
    </div>
  );
};

const WorkspaceInfo = (props) => {
  const { workspace, isLoading } = props;
  const name = workspace.name;
  const id = hashToId(workspace.id);

  return (
    <div className={'flex flex-1 items-center gap-x-4 truncate'}>
      <Skeleton active={isLoading}>
        <AvatarInitials id={id} size={'lg'} name={name} />
      </Skeleton>
      <div className={'flex flex-col gap-y-0.5 truncate items-start'}>
        <Skeleton active={isLoading}>
          <span className={'font-medium truncate max-w-full'}>
            {name || 'placeholder placeholder'}
          </span>
        </Skeleton>
        <Skeleton active={isLoading}>
          <span className={'text-xs text-gray-500 truncate max-w-full'}>
            {workspace?.website || ''}
          </span>
        </Skeleton>
      </div>
    </div>
  );
};

const WorkspaceInviteButton = (props) => {
  const { invite } = props;
  const acceptInvite = useAcceptInvite();

  return (
    <div className={'flex items-center'}>
      <Button
        color={'secondary'}
        onClick={async () => {
          await acceptInvite.mutateAsync(invite.id);
        }}
        // isLoading={resendInvite.isPending}
        // color={resendInvite.isError ? 'callout' : 'tertiary'}
        // onClick={() => resendInvite.mutate()}
      >
        {acceptInvite.isSuccess
          ? 'Accepted'
          : acceptInvite.isError
            ? 'Error'
            : acceptInvite.isPending
              ? 'Accepting...'
              : 'Accept invite'}
      </Button>
    </div>
  );
};

const WorkspaceState = (props) => {
  const { worskpace, workspaceInvite } = props;

  return workspaceInvite ? (
    <div className={'flex items-center gap-2'}>
      <div
        className={classNames(
          'w-fit rounded py-1 px-2 text-xs whitespace-nowrap font-medium',
          workspaceInvite?.accepted ? 'bg-primary-2' : 'bg-gray-300'
        )}
      >
        Invited
      </div>
      <span className={'text-sm text-gray-500 font-medium'}>by {workspaceInvite.fromName}</span>
    </div>
  ) : (
    <div
      className={classNames(
        'w-fit rounded py-1 px-2 text-xs whitespace-nowrap font-medium',
        'bg-primary-2'
      )}
    >
      {'Active'}
    </div>
  );
};
