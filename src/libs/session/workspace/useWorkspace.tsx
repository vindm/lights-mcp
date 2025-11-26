'use client';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { startTransition, useCallback, useContext } from 'react';
import {
  getWorkspaceQueryKey,
  useWorkspaceQuery
} from '#/packages/workspace/queries/useWorkspaceQuery';
import type { Workspace } from '#/packages/workspace/types/Workspace';
import { setWorkspaceAction } from '#/src/libs/session/workspace/setWorkspaceAction';
import { WorkspaceContext } from '#/src/libs/session/workspace/WorkspaceProvider';

const useWorkspace = (): [
  Workspace | null | undefined,
  (
    workspace: Workspace | null,
    opts?: { belongsToUser?: boolean; redirectTo?: string; setCookies?: boolean }
  ) => void,
  boolean
] => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const { workspaceId, setWorkspaceId, setOrganizationId } = useContext(WorkspaceContext);
  const { data: workspace, isLoading } = useWorkspaceQuery(workspaceId);

  const setWorkspace = useCallback(
    (
      workspace: Workspace | null,
      opts?: { belongsToUser?: boolean; redirectTo?: string; setCookies?: boolean }
    ) => {
      startTransition(async () => {
        // causes server navigation with updated cookie
        if (opts?.setCookies !== false) {
          await setWorkspaceAction({
            workspaceId: workspace?.id ?? null,
            organizationId: workspace?.organizationId ?? null,
            createdAt: workspace?.createdAt ?? null,
            belongsToUser: opts?.belongsToUser ?? true
          });
        }

        if (workspace?.adsAccount) {
          queryClient.setQueryData(getWorkspaceQueryKey(workspace.id), workspace);
        }

        setWorkspaceId(workspace?.id ?? null);
        setOrganizationId(workspace?.organizationId ?? null);

        if (opts?.redirectTo) {
          setTimeout(() => {
            router.replace(opts.redirectTo!);
          }, 0);
        }
      });
    },
    [setWorkspaceId, setOrganizationId, queryClient, router]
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

export const useSessionOrganizationId = () => {
  const context = useContext(WorkspaceContext);

  const { organizationId } = context;

  return organizationId;
};

export { useWorkspace };
