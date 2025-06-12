import { UseMutationResult, useMutation, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { getContentItemQueryKey } from '#/packages/content-item/queries/useContentItemQuery';
import { getContentItemsQueryKey } from '#/packages/content-item/queries/useContentItemsQuery';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useSessionWorkspaceId } from '#/src/libs/session/workspace/useWorkspace';
import { MetricPreset } from '../types';
import { getMetricPresetsQueryKey } from './useMetricPresetsQuery';

interface UpdateMetricPresetNameRequest {
  name: string;
}

interface UpdateMetricPresetMetricsRequest {
  metrics: string[];
}

interface UpdateMetricPresetVisibilityRequest {
  visible: boolean;
}

export const useUpdateMetricPresetNameQuery = ({
  adsAccountId,
  onSuccess
}: {
  adsAccountId: AdsAccount['id'];
  onSuccess: (data: MetricPreset) => void;
}): UseMutationResult<MetricPreset, AxiosError, { presetId: string; name: string }> => {
  const workspaceId = useSessionWorkspaceId() || '';
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ presetId, name }) => {
      if (!workspaceId) {
        throw new Error('Workspace ID is required');
      }
      const request: UpdateMetricPresetNameRequest = { name };
      return httpClient.put<MetricPreset>(`/metric-preset/${presetId}/name`, request);
    },
    // add optimistic update

    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: getMetricPresetsQueryKey(workspaceId, adsAccountId)
      });
      onSuccess(data);
    }
  });
};

export const useUpdateMetricPresetMetricsQuery = ({
  adsAccountId,
  onSuccess
}: {
  adsAccountId: AdsAccount['id'];
  onSuccess: (data: MetricPreset) => void;
}): UseMutationResult<MetricPreset, AxiosError, { presetId: string; metrics: string[] }> => {
  const workspaceId = useSessionWorkspaceId() || '';
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ presetId, metrics }) => {
      if (!workspaceId) {
        throw new Error('Workspace ID is required');
      }
      const request: UpdateMetricPresetMetricsRequest = { metrics };
      return httpClient.put<MetricPreset>(`/metric-preset/${presetId}/metrics`, request);
    },
    // add optimistic update
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: getMetricPresetsQueryKey(workspaceId, adsAccountId)
      });
      queryClient.invalidateQueries({
        queryKey: getContentItemsQueryKey(workspaceId)
      });
      queryClient.invalidateQueries({
        queryKey: getContentItemQueryKey()[0]
      });
      onSuccess(data);
    }
  });
};

export const useUpdateMetricPresetVisibilityQuery = ({
  adsAccountId
}: {
  adsAccountId: AdsAccount['id'];
}): UseMutationResult<MetricPreset, AxiosError, { presetId: string; visible: boolean }> => {
  const workspaceId = useSessionWorkspaceId() || '';
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ presetId, visible }) => {
      if (!workspaceId) {
        throw new Error('Workspace ID is required');
      }
      const request: UpdateMetricPresetVisibilityRequest = { visible };
      return httpClient.put<MetricPreset>(`/metric-preset/${presetId}/visibility`, request);
    },
    // add optimistic update
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: getMetricPresetsQueryKey(workspaceId, adsAccountId)
      });
    }
  });
};

export const useUpdateMetricPresetQuery = ({
  adsAccountId,
  onSuccess
}: {
  adsAccountId: AdsAccount['id'];
  onSuccess: (data: MetricPreset) => void;
}): UseMutationResult<
  MetricPreset[],
  AxiosError,
  { presetId: string; metrics: string[]; name: string }
> => {
  const workspaceId = useSessionWorkspaceId() || '';
  const queryClient = useQueryClient();
  const updateMetricsMutation = useUpdateMetricPresetMetricsQuery({
    adsAccountId,
    onSuccess
  });
  const updateNameMutation = useUpdateMetricPresetNameQuery({ adsAccountId, onSuccess });

  return useMutation({
    mutationFn: async ({ presetId, metrics, name }) => {
      if (metrics.length === 0) {
        throw new Error('Metrics are required');
      }
      if (name.length === 0) {
        throw new Error('Name is required');
      }
      const metricsResult = await updateMetricsMutation.mutateAsync({ presetId, metrics });
      await new Promise((resolve) => setTimeout(resolve, 500));
      const nameResult = await updateNameMutation.mutateAsync({ presetId, name });
      return [metricsResult, nameResult];
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: getMetricPresetsQueryKey(workspaceId, adsAccountId)
      });
      onSuccess({ ...data[0], name: data[1].name });
    }
  });
};
