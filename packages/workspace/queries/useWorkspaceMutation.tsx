import { useMutation } from '@tanstack/react-query';
import { getWorkspaceQueryUrl } from '#/packages/workspace/queries/useWorkspaceQuery';
import { Workspace } from '#/packages/workspace/types/Workspace';
import backendHttpClient from '#/src/api/backendHttpClient';

export const useWorkspaceMutation = () =>
  useMutation({
    mutationFn: ({
      workspaceId,
      workspaceData
    }: {
      workspaceId: string;
      workspaceData: Partial<Workspace>;
    }) => backendHttpClient.put<Workspace>(getWorkspaceQueryUrl(workspaceId), workspaceData)
  });
