'use client';
import { useQueryClient } from '@tanstack/react-query';
import React, { useEffect } from 'react';
import { useAnalytics } from '#/src/app/analytics';
import { SessionContext } from '#/src/context/session/SessionContext';
import { getWorkspaceQueryKey, useWorkspaceQuery } from '#/src/queries/useWorkspaceQuery';
import type { Workspace } from '#/src/types/Workspace';

const useWorkspace = (): [Workspace | null | undefined, (workspace: Workspace | null) => void] => {
  const context = React.useContext(SessionContext);
  const analytics = useAnalytics();
  const queryClient = useQueryClient();

  const { workspaceId, setWorkspaceId } = context;
  const { data: workspace } = useWorkspaceQuery(workspaceId, {});

  const setWorkspace = (workspace: Workspace | null) => {
    if (workspace) {
      queryClient.setQueryData(getWorkspaceQueryKey(workspace.id), workspace);
    }

    setWorkspaceId(workspace?.id || null);
  };

  useEffect(() => {
    if (workspace) {
      analytics.group(workspace.id, { name: workspace.name, website: workspace.website });
    }
  }, [workspace]);

  if (context === null) {
    throw new Error('useWorkspace must be used within a SessionProvider');
  }

  return [workspace, setWorkspace];
};

export const useWorkspaceId = (): Workspace['id'] => {
  return useWorkspace()[0]?.id as Workspace['id'];
};

export { useWorkspace };
