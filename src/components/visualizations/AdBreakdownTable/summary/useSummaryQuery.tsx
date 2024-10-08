import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { ModelField } from '#/packages/model-fields/types/ModelField';
import httpClient from '#/src/api/backendHttpClient';
import { compileRequestParams } from '#/src/hooks/AdBreakdownModel/utils/compileRequestParams';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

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

  const requestData = useMemo(
    () => compileRequestParams(model.modelData, ChartType.TABLE),
    [model.tableConfigHashWithoutPageNumber]
  );

  return useQuery<Summary>({
    queryKey: ['summary', model.id, requestData, isPublic],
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
