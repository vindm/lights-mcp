import { HeaderGroup } from '@tanstack/react-table';
import React, { useCallback } from 'react';
import { FirstTH } from '#/src/components/visualizations/AdBreakdownTable/th/FirstTH';
import { SecondTH } from '#/src/components/visualizations/AdBreakdownTable/th/SecondTH';
import { TableProps } from '#/src/components/visualizations/AdBreakdownTable/types';
import { ColumnMeta, getHeaderSize } from '#/src/components/visualizations/AdBreakdownTable/utils';
import { UseSelectedColumnsState } from '#/src/components/visualizations/useSelectedColumnsState';
import { ColorScale } from '#/src/components/visualizations/utils';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';

export const TableHeader: React.FC<
  React.ComponentProps<'thead'> &
    Pick<
      TableProps,
      'id' | 'width' | 'isLoading' | 'selectedColumnsLimit' | 'showHeaderPlaceholder'
    > & {
      selectedColumns: UseSelectedColumnsState[0];
      setSelectedColumns: UseSelectedColumnsState[1];
      headerGroups: HeaderGroup<AdBreakdownResult['result']>[];
      onAllRowsSelection: (isSelected: boolean) => void;
      columnColorScale: ColorScale;
      selectedRowsCount: number;
      dataLength: number;
    }
> = React.forwardRef((props, ref) => {
  const {
    id,
    width,
    isLoading,
    headerGroups,
    selectedColumns,
    setSelectedColumns,
    selectedColumnsLimit,
    showHeaderPlaceholder,
    onAllRowsSelection,
    columnColorScale,
    selectedRowsCount,
    dataLength,
    ...rest
  } = props;

  const handleMeasurementSelection = useCallback(
    (id: string, isSelected: boolean) => {
      setSelectedColumns((prev) => {
        return isSelected
          ? Array.from(new Set(selectedColumnsLimit === 1 ? [id, ...prev] : [...prev, id]))
          : prev.filter((it) => it !== id);
      });
    },
    [selectedColumnsLimit, setSelectedColumns]
  );

  const isSelectionAllowed =
    selectedColumns.length < (selectedColumnsLimit === 1 ? Infinity : selectedColumnsLimit);

  return (
    <thead
      {...rest}
      ref={ref}
      className={'block sticky top-0 w-full z-20 overflow-x-auto no-scrollbar pr-4 lg:pr-10'}
    >
      {headerGroups.map((headerGroup) => (
        <tr key={headerGroup.id} className={'flex w-fit '}>
          {headerGroup.headers.map((header, i) => {
            const thProps = {
              header: showHeaderPlaceholder ? undefined : header,
              width: getHeaderSize(i, headerGroup.headers, width),
              isLast: i === headerGroup.headers.length - 1,
              isLoading,
              showHeaderPlaceholder,
              isResizing: header?.column.getIsResizing(),
              canSort: header?.column.getCanSort(),
              isSorted: header?.column.getIsSorted()
            };

            return i === 0 ? (
              <FirstTH
                key={header.id}
                {...thProps}
                field={(header.column.columnDef.meta as ColumnMeta)?.field}
                selectedRowsCount={selectedRowsCount}
                dataLength={dataLength}
                onAllRowsSelection={onAllRowsSelection}
              >
                {header.column.columnDef.header as string}
              </FirstTH>
            ) : (
              <SecondTH
                key={header.id}
                {...thProps}
                tableId={id}
                tip={(header.column.columnDef.meta as ColumnMeta)?.tip}
                isSelectionAllowed={!showHeaderPlaceholder && isSelectionAllowed}
                selectedColumnsLimit={selectedColumnsLimit}
                columnColorScale={columnColorScale}
                selectedColumns={selectedColumns}
                onColumnSelection={handleMeasurementSelection}
              >
                {header.column.columnDef.header as string}
              </SecondTH>
            );
          })}
        </tr>
      ))}
    </thead>
  );
});
