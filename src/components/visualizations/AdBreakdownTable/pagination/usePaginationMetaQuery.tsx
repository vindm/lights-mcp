import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import httpClient from '#/src/api/backendHttpClient';
import { compileRequestParams } from '#/src/hooks/AdBreakdownModel/utils/compileRequestParams';
import { AdBreakdownModel, DynamicAdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export type PaginationMeta = {
  maxPage: number;
  count: number;
};

type PaginationMetaQueryPropsBase = {
  isPublic?: boolean;
  enabled?: boolean;
  requestData?: DynamicAdBreakdownSpecs;
};

export type PaginationMetaQueryProps = PaginationMetaQueryPropsBase & {
  reportId: AdBreakdownModel['id']; // Explicitly stating that reportId should not be provided
};

export const usePaginationMetaQuery = (props: PaginationMetaQueryProps) => {
  const { isPublic, enabled = true, requestData, reportId } = props;

  return useQuery<PaginationMeta>({
    queryKey: ['pagination-meta', reportId, requestData, isPublic],
    queryFn: ({ queryKey }) => {
      return httpClient.post(
        queryKey[3]
          ? `/content-item/public-key/${queryKey[1]}/pagination-meta`
          : `/content-item/${queryKey[1]}/pagination-meta`,
        queryKey[2]
      );
    },
    enabled: Boolean(reportId) && enabled,
    placeholderData: keepPreviousData
  });
};
