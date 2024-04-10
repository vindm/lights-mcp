import { useQuery } from '@tanstack/react-query/build/modern/index';
import { useCallback, useEffect, useState } from 'react';
import httpClient from '#/src/api/backendHttpClient';
import { getAdBreakdownResultQueryConfig } from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryHash';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export const useTablePagination = (props: { model: AdBreakdownModel }) => {
  const { model } = props;

  const [pagination, setPagination] = useState({
    pageSize: 20,
    pageNumber: 0
  });

  const { data: paginationData } = useQuery({
    queryKey: [
      'summary',
      model.id,
      getAdBreakdownResultQueryConfig(model.modelData, ChartType.TABLE),
      pagination.pageSize
    ],
    queryFn: () => {
      return httpClient.post(
        `/content-item/${model.id}/pagination-meta`,
        model.compileDynamicResultRequestBody(ChartType.TABLE, pagination)
      );
    }
  });

  const handlePaginationChange = useCallback(
    (pagination) => {
      const newPagination =
        typeof pagination === 'function' ? pagination(paginationData) : pagination;

      setPagination((prev) => ({
        ...prev,
        pageNumber: newPagination.pageIndex || 0,
        pageSize: newPagination.pageSize
      }));
    },
    [paginationData]
  );

  useEffect(() => {
    if (paginationData) {
      setPagination((prev) => ({ ...prev, ...paginationData }));
    }
  }, [paginationData]);

  return {
    pagination,
    handlePaginationChange
  };
};
