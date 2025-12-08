'use client';

import React, { useCallback, useState } from 'react';
import {
  useInviteOrganizationMembers,
  useReadOrganizationMembers
} from '#/packages/api/organization';
import { InviteFormBase, InviteFormBaseProps } from '../invite-form-base';
import { OrganizationInviteFormBaseProps } from '../invite-form-base/InviteFormBase';
import { InviteWorkspaceSelector } from '../invite-workspace-selector';

type OrganizationInviteFormProps = {
  onSuccess: () => void;
  onClose: () => void;
};

export const OrganizationInviteForm = ({ onSuccess, onClose }: OrganizationInviteFormProps) => {
  const { mutateAsync: inviteMembers } = useInviteOrganizationMembers();
  const { data: organizationMembers = [] } = useReadOrganizationMembers();
  const [failedInvites, setFailedInvites] = useState<InviteFormBaseProps['failedInvites']>([]);

  const handleSubmit = useCallback<InviteFormBaseProps['onSubmit']>(
    async (invites) => {
      try {
        const response = await inviteMembers({ payload: invites });

        const failed = response.invites.filter((invite) => invite.error);
        if (failed.length > 0) {
          setFailedInvites(
            failed.map(({ email, workspaceIds, role }) => ({ email, workspaceIds, role }))
          );
          return;
        }

        onSuccess?.();
        onClose?.();
      } catch (error) {
        console.error('[OrganizationInviteForm] Error inviting members:', error);
        throw 'Failed to invite members. Please try again.';
      }
    },
    [inviteMembers, onSuccess, onClose]
  );

  const renderWorkspaceSelect = useCallback<
    NonUndefined<OrganizationInviteFormBaseProps['renderWorkspaceSelect']>
  >(
    ({ onChange, workspaceIds, isError }) => (
      <InviteWorkspaceSelector value={workspaceIds} onChange={onChange} isError={isError} />
    ),
    []
  );

  return (
    <InviteFormBase
      mode='organization'
      onSubmit={handleSubmit}
      onClose={onClose}
      organizationMembers={organizationMembers}
      renderWorkspaceSelect={renderWorkspaceSelect}
      failedInvites={failedInvites}
    />
  );
};
