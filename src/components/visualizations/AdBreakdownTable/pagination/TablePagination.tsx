import { Table } from '@tanstack/table-core';
import React from 'react';
import { ReportPagintation } from '#/packages/ui/src/components/Pagination/ReportPagintation';

export const TablePagination: React.FC<{
  table: Table<any>;
  total: number;
}> = (props) => {
  const { table, total } = props;

  const currentPageIndex = table.getState().pagination.pageIndex;
  const currentPageSize = table.getState().pagination.pageSize;

  return (
    <ReportPagintation
      currentPageSize={currentPageSize}
      currentPageIndex={currentPageIndex}
      total={total}
      setPageSize={table.setPageSize}
      setPageIndex={table.setPageIndex}
    />
  );
};
