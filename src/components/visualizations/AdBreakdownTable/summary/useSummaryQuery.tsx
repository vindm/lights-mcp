import { keepPreviousData, useQuery, useQueryClient } from '@tanstack/react-query';
import { getContentItemByPublicKeyQueryKey } from '#/packages/content-item/queries/useContentItemByPublicKeyQuery';
import { getContentItemQueryKey } from '#/packages/content-item/queries/useContentItemQuery';
import { ModelField } from '#/packages/model-field/types/ModelField';
import httpClient from '#/src/api/backendHttpClient';
import { useAdBreakdownQueryKey } from '#/src/queries/useAdBreakdownResultQuery/useAdBreakdownResultQuery';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export interface FieldSummary {
  avg: number;
  sum?: number;
  goalDirection: ModelField['goalDirection'];
}

export type Summary = Record<string, FieldSummary>;
export const useSummaryQuery = (props: { model: AdBreakdownModel; enabled?: boolean }) => {
  const { model, enabled = true } = props;

  const tableQueryKey = useAdBreakdownQueryKey({
    id: model.id,
    specs: model.modelData,
    isPublic: false,
    enabled: true,
    selectedChart: ChartType.TABLE
  });

  const requestData = tableQueryKey[2];
  const isPublic = tableQueryKey[3];

  const q = useQueryClient();
  const report = q.getQueryData(
    isPublic ? getContentItemByPublicKeyQueryKey(model.id) : getContentItemQueryKey(model.id)
  );

  return useQuery<Summary>({
    queryKey: ['summary', model.id, requestData, isPublic, report?.specs?.config?.filters],
    queryFn: ({ queryKey }) => {
      return httpClient.post(
        queryKey[3]
          ? `/content-item/public-key/${queryKey[1]}/summary`
          : `/content-item/${queryKey[1]}/summary`,
        queryKey[2]
      );
    },
    enabled: Boolean(enabled && model.id),
    placeholderData: keepPreviousData
  });
};
