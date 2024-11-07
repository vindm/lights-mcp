import { BellAlertIcon } from '@heroicons/react/24/outline';
import React from 'react';
import { Workspace } from '#/packages/workspace/types/Workspace';
import { WorkspaceInvite } from '#/packages/workspace/types/WorkspaceInvite';

export const WorkspaceInviteBadge: React.FC<{
  workspace?: Workspace;
  workspaceInvite?: WorkspaceInvite;
}> = (props) => {
  const { workspaceInvite } = props;

  return (
    <div className={'flex items-center gap-2.5 truncate'}>
      <BellAlertIcon className={'w-5 h-5 text-callout-800 shrink-0'} />
      <span className={'truncate font-medium text-sm text-callout-800 italic'}>
        Invite from <span className={'font-semibold'}>{workspaceInvite?.fromName}</span>
      </span>
    </div>
  );
};
