import type { Table } from '@tanstack/table-core';
import type { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { DEFAULT_SELECTED_ITEMS_COUNT } from '../utils';

export const useTableRowsSelection = function <TData>(props: {
  model: AdBreakdownModel;
  table: Table<Record<string, any> & TData>;
}) {
  const { model, table } = props;
  const modelData = model.modelData;
  const breakdown = modelData.config.breakdown;

  const handleRowsSelection = (items: any[]) => {
    const rows = table.getSortedRowModel().rows;

    model.setSelectedRows(
      [...items].sort((a, b) => {
        return rows.findIndex((row) => row.original[breakdown] === a[breakdown]) >
          rows.findIndex((row) => row.original[breakdown] === b[breakdown])
          ? 1
          : -1;
      })
    );
  };

  const handleAllRowsSelection = (isSelected: boolean) => {
    model.setSelectedRows(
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
