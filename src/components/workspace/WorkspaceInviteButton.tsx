import React from 'react';
import { useAnalytics } from '#/packages/analytics';
import { Button } from '#/packages/ui';
import { useAcceptInvite } from '#/src/api/invite';

export const WorkspaceInviteButton = (props) => {
  const { invite } = props;
  const acceptInvite = useAcceptInvite();
  const analytics = useAnalytics();

  return (
    <div className={'flex items-center'}>
      <Button
        data-test-id={'accept-invite-btn'}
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
