// import type { Table } from '@tanstack/table-core';
// import { useCallback } from 'react';
// import { Breakdown } from '#/packages/model-field/types/Breakdown';
// import type { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
// import { DEFAULT_SELECTED_ITEMS_COUNT } from '../utils';
//
// export const useTableRowsSelection = function <TData>(props: {
//   breakdown: Breakdown;
//   setSelectedRows: AdBreakdownModel['setSelectedRows'];
//   table: Table<Record<string, any> & TData>;
// }) {
//   const { table, breakdown, setSelectedRows } = props;
//   const rows = table.getSortedRowModel().rows;
//
//   const handleRowsSelection = useCallback(
//     (items: string[]) => {
//       setSelectedRows(
//         [...items].sort((a, b) => {
//           return rows.findIndex((row) => row.original[breakdown] === a) >
//             rows.findIndex((row) => row.original[breakdown] === b)
//             ? 1
//             : -1;
//         })
//       );
//     },
//     [rows, breakdown]
//   );
//
//   const handleAllRowsSelection = useCallback(
//     (isSelected: boolean) => {
//       setSelectedRows(
//         isSelected
//           ? rows.slice(0, DEFAULT_SELECTED_ITEMS_COUNT).map((it) => it.original[breakdown])
//           : []
//       );
//     },
//     [rows, breakdown]
//   );
//
//   return {
//     handleRowsSelection,
//     handleAllRowsSelection
//   };
// };
