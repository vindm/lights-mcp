import { UseMutationResult, useMutation, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useSessionWorkspaceId } from '#/src/libs/session/workspace/useWorkspace';
import { getMetricPresetsQueryKey } from './useMetricPresetsQuery';

export const useDeleteMetricPresetQuery = ({
  adsAccountId
}: {
  adsAccountId: AdsAccount['id'];
}): UseMutationResult<void, AxiosError, string> => {
  const workspaceId = useSessionWorkspaceId() || '';
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (presetId: string) => {
      if (!workspaceId) {
        throw new Error('Workspace ID is required');
      }
      return httpClient.del(`/metric-preset/${presetId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: getMetricPresetsQueryKey(workspaceId, adsAccountId)
      });
    }
  });
};
