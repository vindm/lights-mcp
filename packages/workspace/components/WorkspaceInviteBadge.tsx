import { BellAlertIcon } from '@heroicons/react/24/outline';
import React from 'react';
import { OrganizationWorkspace } from '#/packages/api/organization';

export const WorkspaceInviteBadge: React.FC<{
  workspace?: OrganizationWorkspace;
}> = (props) => {
  const { workspace } = props;

  return (
    <div className={'flex items-center gap-2.5 truncate'}>
      <BellAlertIcon className={'w-5 h-5 text-callout-800 shrink-0'} />
      <span className={'truncate font-medium text-sm text-callout-800 italic'}>
        Invite from <span className={'font-medium'}>{workspace?.invite?.fromName}</span>
      </span>
    </div>
  );
};
