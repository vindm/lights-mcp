import React from 'react';
import { useAnalytics } from '#/packages/analytics';
import { Button } from '#/packages/ui';
import { useAcceptInviteMutation } from '#/packages/workspace-member/queries/useAcceptInviteMutation';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';

export const WorkspaceInviteButton = (props) => {
  const { invite } = props;
  const setWorkspace = useWorkspace()[1];
  const acceptInvite = useAcceptInviteMutation();
  const analytics = useAnalytics();

  return (
    <div className={'flex items-center'}>
      <Button
        data-test-id={'accept-invite-btn'}
        color={'primary'}
        isLoading={acceptInvite.isPending}
        onClick={async () => {
          const r = await acceptInvite.mutateAsync(invite.id);
          setWorkspace(r.workspace);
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
