import React from 'react';
import { toast } from 'react-toastify';
import { OrganizationWorkspace } from '#/packages/api/organization';
import { useJoinWorkspace } from '#/packages/api/workspace';
import { Button } from '#/packages/ui';
import { invariant } from '#/src/utils/invariant';

type WorkspaceJoinButtonProps = {
  workspace: OrganizationWorkspace;
};

export const WorkspaceJoinButton = ({ workspace }: WorkspaceJoinButtonProps) => {
  const {
    mutateAsync: joinWorkspace,
    isPending: isJoinWorkspaceLoading,
    isSuccess: isJoinWorkspaceSuccess
  } = useJoinWorkspace();

  const handleWorkspaceJoin = async () => {
    invariant(workspace?.id, 'Workspace ID is required');
    invariant(workspace?.organizationId, 'Organization ID is required');

    try {
      await joinWorkspace({
        params: { workspaceId: workspace?.id, organizationId: workspace?.organizationId }
      });
    } catch (error) {
      console.error('[WorkspaceJoinButton] Failed to join workspace', error);
      toast.error('Failed to join workspace');
    }
  };

  const getButtonText = () => {
    if (isJoinWorkspaceLoading) {
      return 'Joining';
    }

    if (isJoinWorkspaceSuccess) {
      return 'Joined';
    }

    return 'Join';
  };

  return (
    <Button
      color={'neutral'}
      weight={'outline'}
      onClick={handleWorkspaceJoin}
      isLoading={isJoinWorkspaceLoading}
      isDisabled={isJoinWorkspaceLoading}
    >
      {getButtonText()}
    </Button>
  );
};
