'use client';

import { XMarkIcon } from '@heroicons/react/20/solid';
import React from 'react';
import { Role } from '#/packages/permissions';
import { Tooltip } from '#/packages/ui';
import { OrganizationMemberRoleSelect } from '../organization-member-role-select';

export type InviteMemberRowProps = {
  email: string;
  role: Role;
  workspaceIds: string[];
  isExistingMember: boolean;
  onRoleChange: (role: Role) => void;
  onWorkspaceIdsChange: (workspaceIds: string[]) => void;
  onRemove: () => void;
  renderWorkspaceSelect?: (props: {
    name?: string;
    workspaceIds: string[];
    onChange: (ids: string[]) => void;
    isError?: boolean;
  }) => React.ReactNode;
  formNameForWorkspaceSelect?: string;
  isWorkspaceError?: boolean;
};

export const InviteMemberRow = ({
  email,
  role,
  workspaceIds,
  isExistingMember,
  onRoleChange,
  onWorkspaceIdsChange,
  onRemove,
  renderWorkspaceSelect,
  isWorkspaceError
}: InviteMemberRowProps) => {
  return (
    <li className='flex items-center gap-4 py-3 border-b border-gray-200 last:border-b-0'>
      <div className='flex-1 min-w-0'>
        <p className='text-sm text-gray-800 truncate'>{email}</p>
      </div>
      <div className='flex items-center gap-2'>
        {renderWorkspaceSelect
          ? renderWorkspaceSelect({
              workspaceIds,
              onChange: onWorkspaceIdsChange,
              isError: isWorkspaceError
            })
          : null}

        {isExistingMember && (
          <Tooltip
            id={`role-for-${email}`}
            content="You can't change the role of someone who is already a member of organization"
          />
        )}

        <OrganizationMemberRoleSelect
          role={role}
          onChange={onRoleChange}
          disabled={isExistingMember}
          buttonProps={{
            'data-tooltip-id': isExistingMember ? `role-for-${email}` : undefined
          }}
        />

        <button
          type='button'
          onClick={onRemove}
          className='text-gray-500 hover:text-gray-700 p-1'
          aria-label={`Remove ${email}`}
        >
          <XMarkIcon className='w-5 h-5' />
        </button>
      </div>
    </li>
  );
};
