'use client';
import { useQueryClient } from '@tanstack/react-query';
import React, { useCallback } from 'react';
import { SessionContext } from '#/src/context/session/SessionContext';
import { getWorkspaceQueryKey, useWorkspaceQuery } from '#/src/queries/useWorkspaceQuery';
import type { Workspace } from '#/src/types/Workspace';

const useWorkspace = (): [
  Workspace | null | undefined,
  (workspace: Workspace | null) => void,
  boolean
] => {
  const context = React.useContext(SessionContext);
  const queryClient = useQueryClient();

  const { workspaceId, setWorkspaceId } = context;
  const { data: workspace, isLoading } = useWorkspaceQuery(workspaceId);

  const setWorkspace = useCallback((workspace: Workspace | null) => {
    if (workspace) {
      queryClient.setQueryData(getWorkspaceQueryKey(workspace.id), workspace);
    }

    setWorkspaceId(workspace?.id || null);
  }, []);

  if (context === null) {
    throw new Error('useWorkspace must be used within a SessionProvider');
  }

  return [workspace, setWorkspace, isLoading];
};

export const useWorkspaceId = (): Workspace['id'] => {
  const contextId: Workspace['id'] = useSessionWorkspaceId();
  const workspaceId: Workspace['id'] = useWorkspace()[0]?.id;

  return workspaceId || contextId;
};

export const useSessionWorkspaceId = () => {
  const context = React.useContext(SessionContext);

  const { workspaceId } = context;

  return workspaceId;
};

export { useWorkspace };
