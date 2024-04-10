import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import httpClient from '#/src/api/backendHttpClient';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import { ModelField } from '#/src/types/ModelField';
import { Summary, calcSummary } from './calcSummary';

export const useSummary = (props: {
  model: AdBreakdownModel;
  dataFields?: ModelField[];
  queryResult?: any[];
}): Summary | null => {
  const { model, dataFields, queryResult = [] } = props;

  const totalSpend = useMemo(
    () => queryResult?.reduce((acc, item) => acc + (item['spend'] || 0), 0),
    [queryResult]
  );

  const { data } = useQuery({
    queryKey: ['summary', model.id, model.modelData],
    queryFn: () => {
      return httpClient.post(
        `/content-item/${model.id}/summary`,
        model.compileDynamicResultRequestBody(ChartType.TABLE)
      );
    }
  });

  console.log(data);

  return useMemo(() => {
    return dataFields?.length && queryResult?.length
      ? calcSummary(dataFields, queryResult, totalSpend)
      : null;
  }, [queryResult, dataFields, totalSpend]);
};
