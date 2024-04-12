import { Table } from '@tanstack/table-core';
import React from 'react';
import { MenuKey, Pagination, Select } from '#/packages/ui';

export const TablePagination: React.FC<{
  table: Table<any>;
  total: number;
}> = (props) => {
  const { table, total } = props;

  const currentPageIndex = table.getState().pagination.pageIndex;
  const currentPageSize = table.getState().pagination.pageSize;

  return (
    <div className='flex items-center gap-y-4 gap-x-12 sm:gap-x-8 justify-center sm:justify-between sm:pr-12 pt-6 flex-wrap-reverse'>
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
          {Math.min(currentPageIndex * currentPageSize + currentPageSize, total)} of {total}
        </span>
      </div>

      <Pagination
        pageSize={currentPageSize}
        pageIndex={currentPageIndex}
        total={total}
        onChange={table.setPageIndex}
      />
    </div>
  );
};
