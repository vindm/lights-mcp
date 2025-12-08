'use client';

import React, { useCallback, useState } from 'react';
import {
  useInviteOrganizationMembers,
  useReadOrganizationMembers
} from '#/packages/api/organization';
import { useMembersQuery } from '#/packages/workspace-member/queries/useMembersQuery';
import { useWorkspaceId } from '#/src/libs/session/workspace/useWorkspace';
import { InviteFormBase } from '../invite-form-base';
import {
  InviteFormBaseProps,
  WorkspaceInviteFormBaseProps
} from '../invite-form-base/InviteFormBase';

type WorkspaceInviteFormProps = {
  onSuccess: () => void;
  onClose: () => void;
};

export const WorkspaceInviteForm = ({ onSuccess, onClose }: WorkspaceInviteFormProps) => {
  const workspaceId = useWorkspaceId();
  const { data: organizationMembers = [] } = useReadOrganizationMembers();
  const { data: workspaceMembers = [] } = useMembersQuery();
  const { mutateAsync: inviteMembers } = useInviteOrganizationMembers();
  const [failedInvites, setFailedInvites] = useState<InviteFormBaseProps['failedInvites']>([]);

  const handleSubmit = useCallback<WorkspaceInviteFormBaseProps['onSubmit']>(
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
        console.error('[WorkspaceInviteForm] Error inviting members:', error);
        throw 'Failed to invite members. Please try again.';
      }
    },
    [inviteMembers, onSuccess, onClose]
  );

  if (!workspaceId) {
    return null;
  }

  return (
    <InviteFormBase
      mode='workspace'
      workspaceId={workspaceId}
      onSubmit={handleSubmit}
      onClose={onClose}
      organizationMembers={organizationMembers}
      workspaceMembers={workspaceMembers}
      failedInvites={failedInvites}
    />
  );
};
