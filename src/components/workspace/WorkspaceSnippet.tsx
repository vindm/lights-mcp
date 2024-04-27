import { EllipsisHorizontalIcon } from '@heroicons/react/20/solid';
import { TrashIcon } from '@heroicons/react/24/outline';
import React, { useState } from 'react';
import { Button, Dropdown, DropdownMenu, MenuItems, Skeleton, classNames } from '#/packages/ui';
import { useAcceptInvite } from '#/src/api/invite';
import { useAnalytics } from '#/src/app/analytics';
import { ListItem } from '#/src/components/List/ListItem';
import { DeleteWorkspaceModal } from '#/src/components/workspace/DeleteWorkspaceModal';
import { WorkspaceAdsAccountsStack } from '#/src/components/workspace/WorkspaceAdsAccountsStack';
import {
  WorkspaceInviteBadge,
  WorkspaceSelectButton
} from '#/src/components/workspace/WorkspaceBadge';
import { WorkspaceInfo } from '#/src/components/workspace/WorkspaceInfo';
import { WorkspaceMembersStack } from '#/src/components/workspace/WorkspaceMembersStack';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { useWorkspaceUserMember } from '#/src/hooks/useWorkspaceUserMember';
import { Workspace } from '#/src/types/Workspace';
import { WorkspaceInvite } from '#/src/types/workspaceInvite';

const useWorkspaceActions = (props: {
  workspace?: Workspace;
  workspaceInvite?: WorkspaceInvite;
  onDelete: () => void;
}): MenuItems => {
  const { workspace, workspaceInvite, onDelete } = props;
  const [currentWorkspace] = useWorkspace();

  return [
    workspaceInvite
      ? {
          id: 'leave',
          label: 'Reject invite',
          icon: TrashIcon,
          onClick: () => onDelete()
        }
      : {
          id: 'leave',
          label: 'Leave workspace',
          icon: TrashIcon,
          disabled: workspace?.id === currentWorkspace?.id,
          buttonProps: {
            tip:
              workspace?.id === currentWorkspace?.id
                ? {
                    content: `You can't leave Current workspace`,
                    positionStrategy: 'fixed'
                  }
                : null
          },
          onClick: () => onDelete()
        }
  ].filter(Boolean);
};

export const WorkspaceSnippet: React.FC<{
  index?: number;
  workspace?: Workspace;
  workspaceInvite?: WorkspaceInvite;
  isLoading?: boolean;
}> = (props) => {
  const { isLoading = false, workspace, workspaceInvite } = props;
  const [deleteModal, setDeleteModal] = useState(false);
  const [currentWorkspace] = useWorkspace();

  const isActiveWorkspace = currentWorkspace?.id === workspace?.id;
  const { member } = useWorkspaceUserMember({ workspace });

  const dropdown = useWorkspaceActions({
    workspace,
    workspaceInvite,
    onDelete: () => setDeleteModal(true)
  });

  return (
    <ListItem
      color={workspaceInvite ? 'callout' : isActiveWorkspace ? 'neutral' : undefined}
      className={classNames(
        'relative flex flex-col md:flex-row md:items-center relative rounded border'
      )}
    >
      {deleteModal && (
        <DeleteWorkspaceModal
          workspaceMember={member}
          workspace={workspace}
          onClose={() => setDeleteModal(false)}
        />
      )}

      <div
        className={
          'flex basis-1/3 shrink-1 px-4 md:px-5 items-center truncate min-w-46 min-h-[74px]'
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

      <div className={'flex sm:flex-1 shrink-[2] px-4 pb-4 md:p-4 items-center min-w-40'}>
        <WorkspaceMembersStack workspace={workspace} isLoading={isLoading} />
      </div>

      <div className={'flex flex-1 min-w-[350px] max-md:justify-between'}>
        <div className={'flex md:flex-1 shrink-1 sm:items-center min-w-28 px-4 pb-4 md:p-4'}>
          {workspaceInvite ? (
            <Skeleton active={isLoading}>
              <div className={'flex flex-1 items-center sm:min-w-16'}>
                <WorkspaceInviteBadge workspace={workspace} workspaceInvite={workspaceInvite} />
              </div>
            </Skeleton>
          ) : (
            <div className={'flex flex-1 items-center sm:min-w-16 min-w-28'}>
              <WorkspaceAdsAccountsStack workspace={workspace} isLoading={isLoading} />
            </div>
          )}
        </div>
        <div className={'flex items-end gap-x-4 px-4 pb-4 md:p-4 items-center min-w-20'}>
          <Skeleton active={isLoading}>
            {workspaceInvite ? (
              <WorkspaceInviteButton invite={workspaceInvite} />
            ) : (
              <WorkspaceSelectButton workspace={workspace} />
            )}
          </Skeleton>
        </div>
      </div>

      <div className={'shrink-0 p-4 max-md:hidden'}>
        <Skeleton active={isLoading}>
          <Dropdown
            size={'md'}
            type={'menu'}
            color={'neutral'}
            weight={'ghost'}
            buttonProps={{ noBorder: true }}
            icon={EllipsisHorizontalIcon}
          >
            <DropdownMenu items={dropdown} />
          </Dropdown>
        </Skeleton>
      </div>
    </ListItem>
  );
};

const WorkspaceInviteButton = (props) => {
  const { invite } = props;
  const acceptInvite = useAcceptInvite();
  const analytics = useAnalytics();

  return (
    <div className={'flex items-center'}>
      <Button
        color={'secondary'}
        isLoading={acceptInvite.isPending}
        onClick={async () => {
          await acceptInvite.mutateAsync(invite.id);
          analytics.track('members.invite.accept', {
            source: 'workspaces'
          });
        }}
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
