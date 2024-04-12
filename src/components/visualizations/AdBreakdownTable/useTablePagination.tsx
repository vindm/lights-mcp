import { useCallback } from 'react';
import { usePaginationMetaQuery } from '#/src/components/visualizations/AdBreakdownTable/pagination/usePaginationMetaQuery';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';

export type TablePaginationState = {
  pageIndex: number;
  pageSize: number;
};

export const useTablePagination = (props: { model: AdBreakdownModel; isPublic?: boolean }) => {
  const { model, isPublic } = props;
  const modelPagination = model.modelData.pagination;

  const { data: paginationMeta } = usePaginationMetaQuery({ model, isPublic });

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
        pageNumber:
          (newPagination.pageSize === modelPagination.pageSize && newPagination.pageIndex) || 0,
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
