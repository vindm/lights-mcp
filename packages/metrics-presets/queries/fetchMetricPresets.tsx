import type { DefaultError, QueryClient } from '@tanstack/react-query';
import { getMetricPresetsQueryKey } from '#/packages/metrics-presets/queries/useMetricPresetsQuery';
import type { MetricPreset, MetricPresetsQueryKey } from '#/packages/metrics-presets/types';
import { serverFetch } from '#/src/libs/api/serverFetch';
import { getSessionWorkspaceId } from '#/src/libs/session/workspace/workspaceId';
import { getWorkspaceLatestSelectedAdsAccountId } from '#/src/libs/session/workspace/workspaceLatestSelectedAdsAccountId';

type MetricPresetsResponse = {
  data: MetricPreset[] | undefined;
  error: Error | undefined;
  isError: boolean;
};

export async function fetchMetricPresets(queryClient: QueryClient): Promise<MetricPresetsResponse> {
  const workspaceId = await getSessionWorkspaceId();
  const adsAccountId = await getWorkspaceLatestSelectedAdsAccountId();

  let result: MetricPresetsResponse = {
    data: undefined,
    error: undefined,
    isError: true
  };

  if (!workspaceId || !adsAccountId) {
    return result;
  }

  let response = undefined;
  let err = undefined;

  try {
    response = await queryClient.fetchQuery<
      MetricPreset[],
      DefaultError,
      MetricPreset[],
      MetricPresetsQueryKey
    >({
      queryKey: getMetricPresetsQueryKey(workspaceId, adsAccountId),
      queryFn: async ({ queryKey }) => {
        const [, workspaceId, adsAccountId] = queryKey;
        return serverFetch(
          `/metric-preset?workspaceId=${workspaceId}&adsAccountId=${adsAccountId}`
        );
      },
      retry: 3
    });
  } catch (e) {
    console.error('[ERROR] Failed to fetch metric presets', e);
    err = e instanceof Error ? e : new Error(String(e));
  }

  if (response) {
    result = {
      data: response,
      error: undefined,
      isError: false
    };
  } else {
    result = {
      data: undefined,
      error: err,
      isError: true
    };
  }

  return result;
}
