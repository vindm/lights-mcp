import { SortableContext, horizontalListSortingStrategy } from '@dnd-kit/sortable';
import { HeaderGroup } from '@tanstack/react-table';
import React, { forwardRef, useCallback, useContext } from 'react';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { AdBreakdownTableContext } from '#/src/components/visualizations/AdBreakdownTable/AdBreakdownTableContext';
import { FirstTH } from '#/src/components/visualizations/AdBreakdownTable/th/FirstTH';
import { SecondTH } from '#/src/components/visualizations/AdBreakdownTable/th/SecondTH';
import { TableProps } from '#/src/components/visualizations/AdBreakdownTable/types';
import { ColumnMeta, getHeaderSize } from '#/src/components/visualizations/AdBreakdownTable/utils';
import { UseSelectedColumnsState } from '#/src/components/visualizations/useSelectedColumnsState';
import { ColorScale } from '#/src/components/visualizations/utils';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';

export const TableHeader: React.FC<
  React.ComponentProps<'thead'> &
    Pick<TableProps, 'width' | 'isLoading' | 'selectedColumnsLimit' | 'showHeaderPlaceholder'> & {
      selectedColumns: UseSelectedColumnsState[0];
      setSelectedColumns: UseSelectedColumnsState[1];
      headerGroups: HeaderGroup<AdBreakdownResult['result']>[];
      columnColorScale: ColorScale;

      columnOrder: string[];
    }
> = React.forwardRef((props, ref) => {
  const {
    width,
    isLoading,
    headerGroups,
    selectedColumns,
    setSelectedColumns,
    selectedColumnsLimit,
    showHeaderPlaceholder,
    columnColorScale,
    columnOrder,
    ...rest
  } = props;

  const { id, adsAccountIds } = useContext(AdBreakdownTableContext);
  const { modelFieldsMap } = useModelFieldsByAdsAccountIds(adsAccountIds);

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
          <SortableContext items={columnOrder} strategy={horizontalListSortingStrategy}>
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
                <FirstTH key={header.id} {...thProps} field={modelFieldsMap?.get(header.id)}>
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
          </SortableContext>
        </tr>
      ))}
    </thead>
  );
});
