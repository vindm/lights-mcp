'use client';
import { useQueryClient } from '@tanstack/react-query';
import { usePathname, useRouter } from 'next/navigation';
import { startTransition, useCallback, useContext, useEffect, useRef, useState } from 'react';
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
    opts?: { belongsToUser?: boolean; redirectTo?: string; setCookies?: string }
  ) => void,
  boolean
] => {
  const queryClient = useQueryClient();
  const pathname = usePathname();
  const { workspaceId, setWorkspaceId } = useContext(WorkspaceContext);
  const { data: workspace, isLoading } = useWorkspaceQuery(workspaceId);
  const [redirecting, setRedirecting] = useState<string | null>(null);

  const setWorkspace = useCallback(
    (
      workspace: Workspace | null,
      opts?: { belongsToUser?: boolean; setCookies?: boolean; redirectTo?: string }
    ) => {
      if (workspace?.adsAccount) {
        queryClient.setQueryData(getWorkspaceQueryKey(workspace.id), workspace);
      }

      setWorkspaceId(workspace?.id ?? null);

      if (opts?.redirectTo || opts?.setCookies !== false) {
        startTransition(async () => {
          // causes server navigation with updated cookie
          if (opts?.setCookies !== false) {
            await setWorkspaceAction({
              workspaceId: workspace?.id ?? null,
              createdAt: workspace?.createdAt ?? null,
              belongsToUser: opts?.belongsToUser ?? true
            });
          }

          if (opts?.redirectTo) {
            setRedirecting(opts?.redirectTo);
          }
        });
      }
    },
    [queryClient, setWorkspaceId]
  );

  const router = useRouter();
  const triggered = useRef(false);
  useEffect(() => {
    if (redirecting && !triggered.current) {
      if (redirecting === pathname) {
        router.refresh();
      } else {
        router.replace(redirecting);
      }
    }
  }, [redirecting, pathname]);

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
