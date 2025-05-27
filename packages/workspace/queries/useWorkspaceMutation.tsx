import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getWorkspaceQueryKey,
  getWorkspaceQueryUrl
} from '#/packages/workspace/queries/useWorkspaceQuery';
import { Workspace } from '#/packages/workspace/types/Workspace';
import backendHttpClient from '#/src/libs/api/backendHttpClient';
import { useSessionWorkspaceId } from '#/src/libs/session/workspace/useWorkspace';
import { getWorkspacesQueryKey } from './useWorkspacesQuery';

export const useWorkspaceMutation = (props) => {
  const queryClient = useQueryClient();
  const workspaceId = useSessionWorkspaceId();

  return useMutation({
    mutationFn: ({
      workspaceId,
      workspaceData
    }: {
      workspaceId: string;
      workspaceData: Partial<Workspace>;
    }) => backendHttpClient.put<Workspace>(getWorkspaceQueryUrl(workspaceId), workspaceData),
    onMutate: ({ workspaceId, workspaceData }) => {
      if (workspaceId) {
        queryClient.setQueryData(
          getWorkspaceQueryKey(workspaceId),
          (oldWorkspace: Workspace | undefined) => {
            if (oldWorkspace?.id === workspaceId) {
              return { ...oldWorkspace, ...workspaceData };
            }
            return oldWorkspace;
          }
        );
      }

      queryClient.setQueryData(
        getWorkspacesQueryKey(),
        (oldWorkspaces: Workspace[] | undefined) => {
          return oldWorkspaces?.map((workspace) => {
            if (workspace.id === workspaceId) {
              return { ...workspace, ...workspaceData };
            }
            return workspace;
          });
        }
      );
    },
    onSuccess: () => {
      if (workspaceId) {
        queryClient.invalidateQueries({ queryKey: getWorkspaceQueryKey(workspaceId) });
      }

      queryClient.invalidateQueries({ queryKey: getWorkspacesQueryKey() });

      props.onSuccess?.();
    }
  });
};
