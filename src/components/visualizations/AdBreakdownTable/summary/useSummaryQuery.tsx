import { keepPreviousData, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAdBreakdownQueryKey } from '#/packages/answer/queries/useAdBreakdownResultQuery/useAdBreakdownResultQuery';
import { getContentItemByPublicKeyQueryKey } from '#/packages/content-item/queries/useContentItemByPublicKeyQuery';
import { getContentItemQueryKey } from '#/packages/content-item/queries/useContentItemQuery';
import { AdBreakdownModel } from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { ModelField } from '#/packages/model-field/types/ModelField';
import httpClient from '#/src/libs/api/backendHttpClient';

export interface FieldSummary {
  avg: number;
  sum?: number;
  goalDirection: ModelField['goalDirection'];
}

export type Summary = Record<string, FieldSummary>;
export const useSummaryQuery = (props: {
  model: AdBreakdownModel;
  enabled?: boolean;
  isPublic?: boolean;
}) => {
  const { model, enabled = true, isPublic } = props;

  const tableQueryKey = useAdBreakdownQueryKey({
    id: model.id,
    specs: model.modelData,
    isPublic,
    selectedChart: ChartType.TABLE
  });

  const requestData = tableQueryKey[2];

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
