import React from 'react';
import { Button } from '#/packages/ui';
import { useAcceptInvite } from '#/src/api/invite';
import { useAnalytics } from '#/src/app/analytics';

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
