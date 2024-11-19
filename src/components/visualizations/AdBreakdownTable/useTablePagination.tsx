import { useQueryClient } from '@tanstack/react-query';
import { useCallback, useEffect, useRef } from 'react';
import { getUpdateContentItemSpecsMutationQueryKey } from '#/packages/content-item/queries/useContentItemMutation';
import { getContentItemQueryKey } from '#/packages/content-item/queries/useContentItemQuery';
import { usePaginationMetaQuery } from '#/src/components/visualizations/AdBreakdownTable/pagination/usePaginationMetaQuery';
import { useAdBreakdownQueryKey } from '#/src/queries/useAdBreakdownResultQuery/useAdBreakdownResultQuery';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export type TablePaginationState = {
  pageIndex: number;
  pageSize: number;
};

export const useTablePagination = (props: {
  model: AdBreakdownModel;
  isPublic?: boolean;
  enabled?: boolean;
}) => {
  const { model, enabled } = props;
  const modelPagination = model.modelData.pagination;

  const tableQueryKey = useAdBreakdownQueryKey({
    id: model.id,
    specs: model.modelData,
    isPublic: false,
    enabled: true,
    selectedChart: ChartType.TABLE
  });

  const prevPagination = useRef(modelPagination);
  const scrollToRef = useRef<HTMLDivElement>(null);

  const { data: paginationMeta } = usePaginationMetaQuery({
    requestData: tableQueryKey[2],
    isPublic: tableQueryKey[3],
    reportId: model.id,
    enabled
  });

  const handlePaginationChange = useCallback(
    (
      pagination:
        | TablePaginationState
        | ((pagination: TablePaginationState) => TablePaginationState)
    ) => {
      const newPagination =
        typeof pagination === 'function'
          ? pagination({
              pageIndex: modelPagination?.pageNumber || 0,
              pageSize: modelPagination?.pageSize || 20
            })
          : pagination;

      model.setPagination({
        pageNumber:
          (newPagination.pageSize === modelPagination?.pageSize && newPagination.pageIndex) || 0,
        pageSize: newPagination.pageSize
      });
    },
    [model.setPagination, modelPagination?.pageNumber, modelPagination?.pageSize]
  );

  useEffect(() => {
    if (
      typeof modelPagination?.pageNumber !== 'undefined' &&
      (modelPagination?.pageNumber !== prevPagination.current?.pageNumber ||
        modelPagination?.pageSize !== prevPagination.current.pageSize)
    ) {
      scrollToRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      prevPagination.current = modelPagination;
    }
  }, [modelPagination?.pageNumber, modelPagination?.pageSize]);

  return {
    scrollToRef: scrollToRef,
    paginationMeta,
    handlePaginationChange
  };
};
