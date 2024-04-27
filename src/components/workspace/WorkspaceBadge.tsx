import { BellAlertIcon } from '@heroicons/react/24/outline';
import React from 'react';
import { Button } from '#/packages/ui';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { Workspace } from '#/src/types/Workspace';
import { WorkspaceInvite } from '#/src/types/workspaceInvite';

export const WorkspaceSelectButton: React.FC<{ workspace?: Workspace }> = (props) => {
  const { workspace } = props;
  const [currentWorkspace, setWorkSpace] = useWorkspace();

  return workspace?.id !== currentWorkspace?.id ? (
    <Button
      color={'tertiary'}
      onClick={() => {
        setWorkSpace(workspace);
      }}
    >
      Select
    </Button>
  ) : (
    <Button color={'primary'} isStatic>
      Active
    </Button>
  );
};

export const WorkspaceInviteBadge: React.FC<{
  workspace?: Workspace;
  workspaceInvite?: WorkspaceInvite;
}> = (props) => {
  const { workspaceInvite } = props;

  return (
    <div className={'flex items-center gap-2 truncate p-1'}>
      <BellAlertIcon className={'w-4- h-4 text-callout-7'} />
      <span className={'text-sm text-callout-9 font-medium truncate '}>
        Invite from <span className={'font-semibold'}>{workspaceInvite?.fromName}</span>
      </span>
    </div>
  );
};
