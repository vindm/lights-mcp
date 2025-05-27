'use client';
import { useQueryClient } from '@tanstack/react-query';
import { useCallback, useContext } from 'react';
import {
  getWorkspaceQueryKey,
  useWorkspaceQuery
} from '#/packages/workspace/queries/useWorkspaceQuery';
import type { Workspace } from '#/packages/workspace/types/Workspace';
import { WorkspaceContext } from '#/src/libs/session/workspace/WorkspaceProvider';

const useWorkspace = (): [
  Workspace | null | undefined,
  (workspace: Workspace | null, opts?: { belongsToUser?: boolean }) => void,
  boolean
] => {
  const queryClient = useQueryClient();
  const { workspaceId, setWorkspaceId, setWorkspaceCreatedAt, setWorkspaceBelongsToUser } =
    useContext(WorkspaceContext);
  const { data: workspace, isLoading } = useWorkspaceQuery(workspaceId);

  const setWorkspace = useCallback(
    (workspace: Workspace | null, opts?: { belongsToUser?: boolean }) => {
      if (workspace) {
        queryClient.setQueryData(getWorkspaceQueryKey(workspace.id), workspace);
      }

      setWorkspaceId(workspace?.id ?? null);
      setWorkspaceCreatedAt(workspace?.createdAt ?? null);
      setWorkspaceBelongsToUser(opts?.belongsToUser ?? true);
    },
    [queryClient, setWorkspaceId, setWorkspaceCreatedAt, setWorkspaceBelongsToUser]
  );

  return [workspace, setWorkspace, isLoading];
};

export const useWorkspaceId = (): Workspace['id'] | null => {
  const contextId: Workspace['id'] | null = useSessionWorkspaceId();
  const workspaceId: Workspace['id'] | undefined = useWorkspace()[0]?.id;

  return workspaceId || contextId;
};

export const useSessionWorkspaceId = () => {
  const context = useContext(WorkspaceContext);

  const { workspaceId } = context;

  return workspaceId;
};

export { useWorkspace };
