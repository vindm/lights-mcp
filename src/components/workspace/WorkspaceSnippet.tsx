import { EllipsisHorizontalIcon } from '@heroicons/react/20/solid';
import React, { useState } from 'react';
import { Button, Dropdown, DropdownMenu, Skeleton, classNames } from '#/packages/ui';
import { useAcceptInvite } from '#/src/api/invite';
import { useAnalytics } from '#/src/app/analytics';
import { Snippet } from '#/src/components/List/Snippet';
import { DeleteWorkspaceModal } from '#/src/components/workspace/DeleteWorkspaceModal';
import { useWorkspaceActions } from '#/src/components/workspace/useWorkspaceActions';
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

export const WorkspaceSnippet: React.FC<{
  index?: number;
  workspace?: Workspace;
  workspaceInvite?: WorkspaceInvite;
  isLoading?: boolean;
}> = (props) => {
  const {
    isLoading = false,
    workspace,
    workspaceInvite,
    Component = isLoading ? 'div' : Snippet
  } = props;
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
    <Component
      id={workspace?.id}
      data-invited={Boolean(workspaceInvite)}
      color={workspaceInvite ? 'callout' : isActiveWorkspace ? 'neutral' : undefined}
      withAnimation={!isLoading}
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
          'flex basis-1/3 shrink-1 px-4 md:px-5 items-center truncate min-w-46 min-h-[70px]'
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

      <div className={'flex flex-1 sm:min-w-[300px] max-md:justify-between'}>
        <div className={'flex md:flex-1 shrink-1 sm:items-center min-w-20 px-4 pb-4 md:p-4'}>
          {workspaceInvite ? (
            <Skeleton active={isLoading}>
              <div className={'flex flex-1 items-center sm:min-w-16 max-w-full'}>
                <WorkspaceInviteBadge workspace={workspace} workspaceInvite={workspaceInvite} />
              </div>
            </Skeleton>
          ) : (
            <div className={'flex flex-1 items-center min-w-28 sm:min-w-24'}>
              <WorkspaceAdsAccountsStack workspace={workspace} isLoading={isLoading} />
            </div>
          )}
        </div>
        <div
          className={
            'flex justify-end gap-x-4 pl-4 max-md:pr-4 max-md:pb-4 items-center sm:min-w-28'
          }
        >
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
    </Component>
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
        weight={'outline'}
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
