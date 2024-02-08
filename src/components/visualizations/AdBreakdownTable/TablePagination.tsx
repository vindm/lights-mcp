import React from 'react';
import { Table } from '@tanstack/table-core';
import { MenuKey, Pagination, Select } from '#/packages/ui';

export const TablePagination: React.FC<{
  table: Table<any>;
  queryResult?: any[];
}> = (props) => {
  const { table, queryResult } = props;

  const currentPageIndex = table.getState().pagination.pageIndex;
  const currentPageSize = table.getState().pagination.pageSize;

  return (
    <div className='flex items-center gap-2 justify-between pr-12 py-6 flex-wrap'>
      <div className={'flex items-center gap-3'}>
        <Select
          value={currentPageSize as MenuKey}
          options={[10, 20, 50, 100].map((pageSize) => ({
            id: pageSize,
            label: `${pageSize} results`,
            value: pageSize
          }))}
          onChange={(key) => table.setPageSize(key as number)}
        />

        <span className='text-sm'>
          {currentPageIndex * currentPageSize + 1} -{' '}
          {Math.min(currentPageIndex * currentPageSize + currentPageSize, queryResult?.length)} of{' '}
          {queryResult?.length}
        </span>
      </div>

      <Pagination
        pageSize={currentPageSize}
        pageIndex={currentPageIndex}
        total={queryResult?.length || 0}
        onChange={table.setPageIndex}
      />
    </div>
  );
};
