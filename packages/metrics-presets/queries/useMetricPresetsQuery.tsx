import { UseQueryResult, useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { Workspace } from '#/packages/workspace/types/Workspace';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useSessionWorkspaceId } from '#/src/libs/session/workspace/useWorkspace';
import { MetricPreset, MetricPresetsQueryKey } from '../types';

export const getMetricPresetsQueryKey = (
  workspaceId: Workspace['id'],
  adsAccountId: string
): MetricPresetsQueryKey => ['metrics-presets', workspaceId, adsAccountId];

const getMetricPresetsQueryUrl = (workspaceId: Workspace['id'], adsAccountId: AdsAccount['id']) => {
  const baseUrl = '/metric-preset';

  return `${baseUrl}?workspaceId=${workspaceId}&adsAccountId=${adsAccountId}`;
};

export function useMetricPresetsQuery(
  adsAccountId: string
): UseQueryResult<MetricPreset[], AxiosError> {
  const workspaceId = useSessionWorkspaceId() || '';
  const queryKey = getMetricPresetsQueryKey(workspaceId, adsAccountId);

  return useQuery({
    queryKey,
    queryFn: ({ queryKey }) => {
      const [, workspaceId] = queryKey;
      return workspaceId
        ? httpClient.get<MetricPreset[]>(getMetricPresetsQueryUrl(workspaceId, adsAccountId))
        : Promise.resolve([]);
    },
    enabled: Boolean(workspaceId && adsAccountId)
  });
}
