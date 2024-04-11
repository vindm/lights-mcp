import { useQuery } from '@tanstack/react-query';
import { keepPreviousData } from '@tanstack/react-query/build/modern';
import { useFlag } from '@unleash/nextjs';
import { useMemo } from 'react';
import httpClient from '#/src/api/backendHttpClient';
import { useModelRequestData } from '#/src/queries/useAdBreakdownResultQuery';
import { AdBreakdownModel, AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import { ModelField } from '#/src/types/ModelField';
import { Summary, calcSummary } from './calcSummary';

const useSummaryQuery = (props: { model: AdBreakdownModel; enabled?: boolean }) => {
  const { model, enabled } = props;

  const { requestData } = useModelRequestData(
    model,
    ChartType.TABLE,
    useMemo<AdBreakdownSpecs>(
      () => ({
        ...model.modelData,
        pagination: { pageSize: model.modelData.pagination.pageSize, pageNumber: 0 }
      }),
      [model.modelData]
    )
  );

  return useQuery({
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
}): Summary | null => {
  const { model, dataFields, queryResult = [] } = props;

  const withSummary = useFlag('superads.table.summary');
  const { data: summary } = useSummaryQuery({ model, enabled: withSummary });

  const totalSpend = useMemo(
    () => queryResult?.reduce((acc, item) => acc + (item['spend'] || 0), 0),
    [queryResult]
  );

  const calculatedSummary = useMemo(() => {
    return withSummary && dataFields?.length && queryResult?.length
      ? calcSummary(model.modelData.config.breakdown, dataFields, queryResult, totalSpend)
      : null;
  }, [withSummary, queryResult, dataFields, totalSpend]);

  console.log({ calculatedSummary, loadedSummary: summary });

  return calculatedSummary;
};
