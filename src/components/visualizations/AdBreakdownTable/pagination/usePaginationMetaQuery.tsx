import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import httpClient from '#/src/api/backendHttpClient';
import { compileRequestParams } from '#/src/hooks/AdBreakdownModel/utils/compileRequestParams';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export type PaginationMeta = {
  maxPage: number;
  count: number;
};

export const usePaginationMetaQuery = (props: {
  model: AdBreakdownModel;
  isPublic?: boolean;
  enabled?: boolean;
}) => {
  const { model, isPublic, enabled = true } = props;

  const requestData = useMemo(
    () => compileRequestParams(model.modelData, ChartType.TABLE),
    [model.tableConfigHashWithoutPageNumber]
  );

  return useQuery<PaginationMeta>({
    queryKey: ['pagination-meta', model.id, requestData, isPublic],
    queryFn: ({ queryKey }) => {
      return httpClient.post(
        queryKey[3]
          ? `/content-item/public-key/${queryKey[1]}/pagination-meta`
          : `/content-item/${queryKey[1]}/pagination-meta`,
        queryKey[2]
      );
    },
    enabled: Boolean(model.id) && enabled,
    placeholderData: keepPreviousData
  });
};
