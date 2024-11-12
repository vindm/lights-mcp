import { EllipsisHorizontalIcon } from '@heroicons/react/20/solid';
import React, { useState } from 'react';
import { Dropdown, DropdownButtonProps, DropdownMenu, IMenuItem, Skeleton } from '#/packages/ui';
import { DeleteWorkspaceModal } from '#/packages/workspace/components/DeleteWorkspaceModal';
import { useWorkspaceActions } from '#/packages/workspace/components/useWorkspaceActions';
import { WorkspaceAdsAccountsStack } from '#/packages/workspace/components/WorkspaceAdsAccountsStack';
import { WorkspaceInfo } from '#/packages/workspace/components/WorkspaceInfo';
import { WorkspaceInviteBadge } from '#/packages/workspace/components/WorkspaceInviteBadge';
import { WorkspaceInviteButton } from '#/packages/workspace/components/WorkspaceInviteButton';
import { WorkspaceMembersStack } from '#/packages/workspace/components/WorkspaceMembersStack';
import { WorkspaceSelectButton } from '#/packages/workspace/components/WorkspaceSelectButton';
import { useWorkspaceUserMember } from '#/packages/workspace/hooks/useWorkspaceUserMember';
import { WorkspaceWithMembers } from '#/packages/workspace/types/Workspace';
import { WorkspaceInvite } from '#/packages/workspace/types/WorkspaceInvite';
import { Snippet } from '#/src/components/List/Snippet';
import { useSessionWorkspaceId } from '#/src/context/session/hooks/useWorkspace';
import { RenameWorkspaceModal } from './RenameWorkspaceModal';

const WorkspaceDropdown: React.FC<{
  buttonProps: Partial<DropdownButtonProps>;
  setDeleteModal: React.Dispatch<React.SetStateAction<boolean>>;
  setRenameModal: React.Dispatch<React.SetStateAction<boolean>>;
  workspace?: WorkspaceWithMembers;
  workspaceInvite?: WorkspaceInvite;
}> = ({ buttonProps, setDeleteModal, setRenameModal, workspace, workspaceInvite }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const dropdown = useWorkspaceActions({
    workspace,
    workspaceInvite,
    onDelete: () => setDeleteModal(true),
    onRename: () => setRenameModal(true)
  });

  return (
    <Dropdown
      size={'md'}
      type={'menu'}
      color={'neutral'}
      weight={'ghost'}
      buttonProps={buttonProps}
      icon={EllipsisHorizontalIcon}
      controlled
      open={dropdownOpen}
      onOpenChange={setDropdownOpen}
    >
      <DropdownMenu
        items={(dropdown as IMenuItem[]).map((item) => ({
          ...item,
          onClick: (e) => {
            item.onClick?.(e);
            setDropdownOpen(false);
          }
        }))}
      />
    </Dropdown>
  );
};

export const WorkspaceSnippet: React.FC<{
  index?: number;
  workspace?: WorkspaceWithMembers;
  workspaceInvite?: WorkspaceInvite;
  isLoading?: boolean;
  Component?: React.ComponentType;
}> = (props) => {
  const {
    isLoading = false,
    workspace,
    workspaceInvite,
    Component = isLoading ? 'div' : Snippet
  } = props;

  const [deleteModal, setDeleteModal] = useState(false);
  const [renameModal, setRenameModal] = useState(false);
  const workspaceId = useSessionWorkspaceId();

  const isActiveWorkspace = workspaceId === workspace?.id;
  const { member } = useWorkspaceUserMember({ workspace });

  return (
    <Component
      data-test-id={workspace?.id}
      data-active={isActiveWorkspace}
      data-invited={Boolean(workspaceInvite)}
      color={
        isLoading
          ? undefined
          : workspaceInvite
            ? 'callout'
            : isActiveWorkspace
              ? 'neutral'
              : undefined
      }
      className={'relative flex flex-col md:flex-row md:items-center rounded border'}
    >
      {deleteModal && (
        <DeleteWorkspaceModal
          workspaceMember={member}
          workspace={workspace}
          onClose={() => setDeleteModal(false)}
        />
      )}

      {renameModal && (
        <RenameWorkspaceModal workspace={workspace} onClose={() => setRenameModal(false)} />
      )}

      <div
        className={
          'flex basis-1/3 shrink-1 px-4 md:px-5 items-center truncate min-w-46 min-h-[70px]'
        }
      >
        <WorkspaceInfo workspace={workspace} isLoading={isLoading} />
        <WorkspaceDropdown
          buttonProps={{
            noBorder: true,
            className: 'md:hidden',
            ['data-test-id']: 'workspace-action-btn-sm'
          }}
          setDeleteModal={setDeleteModal}
          setRenameModal={setRenameModal}
          workspace={workspace}
          workspaceInvite={workspaceInvite}
        />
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
          <WorkspaceDropdown
            buttonProps={{ noBorder: true, ['data-test-id']: 'workspace-action-btn' }}
            setDeleteModal={setDeleteModal}
            setRenameModal={setRenameModal}
            workspace={workspace}
            workspaceInvite={workspaceInvite}
          />
        </Skeleton>
      </div>
    </Component>
  );
};
