import { UseMutationResult, useMutation, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { Platform } from '#/packages/ads-account/constants/Platform';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useSessionWorkspaceId } from '#/src/libs/session/workspace/useWorkspace';
import { MetricPreset, MetricPresetType } from '../types';
import { getMetricPresetsQueryKey } from './useMetricPresetsQuery';

interface CreateMetricPresetRequest {
  workspaceId: string;
  metrics: string[];
  name: string;
  visible: boolean;
  category: MetricPresetType;
  platform: Platform;
  adsAccountId: string;
}

export const useAddMetricPresetQuery = ({
  onSuccess
}: {
  onSuccess: (data: MetricPreset) => void;
}): UseMutationResult<MetricPreset, AxiosError, Omit<CreateMetricPresetRequest, 'workspaceId'>> => {
  const workspaceId = useSessionWorkspaceId() || '';
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data) => {
      if (!workspaceId) {
        throw new Error('Workspace ID is required');
      }
      const request: CreateMetricPresetRequest = {
        ...data,
        workspaceId
      };
      return httpClient.post<MetricPreset>('/metric-preset', request);
    },
    onSuccess: (data) => {
      if (data) {
        queryClient.invalidateQueries({
          queryKey: getMetricPresetsQueryKey(workspaceId, data.adsAccountId)
        });
      }
      onSuccess(data);
    }
  });
};
