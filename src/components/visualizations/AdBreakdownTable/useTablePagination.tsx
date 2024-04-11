import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useCallback, useMemo } from 'react';
import httpClient from '#/src/api/backendHttpClient';
import { useModelRequestData } from '#/src/queries/useAdBreakdownResultQuery';
import { AdBreakdownModel, AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export type TablePaginationState = {
  pageIndex: number;
  pageSize: number;
};

export type PaginationMeta = {
  maxPage: number;
  count: number;
};

const usePaginationMetaQuery = (props: { model: AdBreakdownModel }) => {
  const { model } = props;

  const { requestData } = useModelRequestData(
    model,
    ChartType.TABLE,
    useMemo<AdBreakdownSpecs>(
      () => ({
        ...model.modelData,
        pagination: { pageSize: model.modelData.pagination?.pageSize || 20, pageNumber: 0 }
      }),
      [model.modelData]
    )
  );

  return useQuery<PaginationMeta>({
    queryKey: ['pagination-meta', model.id, requestData],
    queryFn: ({ queryKey }) => {
      return httpClient.post(`/content-item/${queryKey[1]}/pagination-meta`, queryKey[2]);
    },
    placeholderData: keepPreviousData
  });
};

export const useTablePagination = (props: { model: AdBreakdownModel }) => {
  const { model } = props;
  const modelPagination = model.modelData.pagination;

  const { data: paginationMeta } = usePaginationMetaQuery({ model });

  const handlePaginationChange = useCallback(
    (
      pagination:
        | TablePaginationState
        | ((pagination: TablePaginationState) => TablePaginationState)
    ) => {
      const newPagination =
        typeof pagination === 'function'
          ? pagination({
              pageIndex: modelPagination.pageNumber || 0,
              pageSize: modelPagination.pageSize || 20
            })
          : pagination;

      model.setPagination({
        pageNumber: newPagination.pageIndex || 0,
        pageSize: newPagination.pageSize
      });
    },
    [modelPagination]
  );

  return {
    paginationMeta,
    handlePaginationChange
  };
};
