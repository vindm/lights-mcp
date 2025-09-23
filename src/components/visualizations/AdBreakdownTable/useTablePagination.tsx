import { useCallback, useEffect, useRef } from 'react';
import { useAdBreakdownQueryKey } from '#/packages/answer/queries/useAdBreakdownResultQuery/useAdBreakdownResultQuery';
import { AdBreakdownModel } from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { usePaginationMetaQuery } from '#/src/components/visualizations/AdBreakdownTable/pagination/usePaginationMetaQuery';
import { ContentItemType } from '#/packages/content-item';

export type TablePaginationState = {
  pageIndex: number;
  pageSize: number;
};

export const useTablePagination = (props: {
  model: AdBreakdownModel;
  isPublic?: boolean;
  enabled?: boolean;
  type?: ContentItemType;
}) => {
  const { model, enabled, isPublic, type } = props;
  const modelPagination = model.modelData.pagination;

  const tableQueryKey = useAdBreakdownQueryKey({
    id: model.id,
    specs: model.modelData,
    isPublic,
    selectedChart: ChartType.TABLE,
    type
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
