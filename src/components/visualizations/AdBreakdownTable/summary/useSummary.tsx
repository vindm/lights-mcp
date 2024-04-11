import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useFlag } from '@unleash/nextjs';
import { useMemo } from 'react';
import httpClient from '#/src/api/backendHttpClient';
import { useModelRequestData } from '#/src/queries/useAdBreakdownResultQuery';
import { AdBreakdownModel, AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import { ModelField } from '#/src/types/ModelField';
import { TableSummary, calcSummary } from './calcSummary';

export interface FieldSummary {
  avg: number;
  sum?: number;
  goalDirection: ModelField['goalDirection'];
}
export type Summary = Record<string, FieldSummary>;

const useSummaryQuery = (props: { model: AdBreakdownModel; enabled?: boolean }) => {
  const { model, enabled } = props;

  const { requestData } = useModelRequestData(
    model,
    ChartType.TABLE,
    useMemo<AdBreakdownSpecs>(
      () => ({
        ...model.modelData,
        pagination: {
          pageSize: model.modelData.pagination.pageSize,
          pageNumber: 0
        }
      }),
      [model.modelData]
    )
  );

  return useQuery<Summary>({
    queryKey: ['summary', model.id, requestData],
    queryFn: ({ queryKey }) => {
      return httpClient.post(`/content-item/${queryKey[1]}/summary`, queryKey[2]);
    },
    enabled,
    placeholderData: keepPreviousData
  });
};

export const useSummary = (props: {
  model: AdBreakdownModel;
  dataFields?: ModelField[];
  queryResult?: any[];
}): TableSummary | null => {
  const { model, dataFields, queryResult = [] } = props;

  const withSummary = useFlag('superads.table.summary');
  const { data: summary } = useSummaryQuery({
    model,
    enabled: withSummary
  });

  return useMemo<TableSummary | null>(() => {
    return summary && withSummary && dataFields?.length && queryResult?.length
      ? calcSummary(model.modelData.config.breakdown, queryResult, summary)
      : null;
  }, [model.modelData.config.breakdown, withSummary, queryResult]);
};
