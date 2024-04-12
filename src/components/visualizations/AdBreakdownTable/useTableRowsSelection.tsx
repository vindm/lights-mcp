import type { Table } from '@tanstack/table-core';
import type { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { Breakdown } from '#/src/types/Breakdown';
import { DEFAULT_SELECTED_ITEMS_COUNT } from '../utils';

export const useTableRowsSelection = function <TData>(props: {
  breakdown: Breakdown;
  setSelectedRows: AdBreakdownModel['setSelectedRows'];
  table: Table<Record<string, any> & TData>;
}) {
  const { table, breakdown, setSelectedRows } = props;

  const handleRowsSelection = (items: string[]) => {
    const rows = table.getSortedRowModel().rows;

    setSelectedRows(
      [...items].sort((a, b) => {
        return rows.findIndex((row) => row.original[breakdown] === a) >
          rows.findIndex((row) => row.original[breakdown] === b)
          ? 1
          : -1;
      })
    );
  };

  const handleAllRowsSelection = (isSelected: boolean) => {
    setSelectedRows(
      isSelected
        ? table
            .getSortedRowModel()
            .rows.slice(0, DEFAULT_SELECTED_ITEMS_COUNT)
            .map((it) => it.original[breakdown])
        : []
    );
  };

  return {
    handleRowsSelection,
    handleAllRowsSelection
  };
};
