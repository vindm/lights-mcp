import { Row } from '@tanstack/react-table';
import React from 'react';
import { TableSummaryCell } from '#/src/components/visualizations/AdBreakdownTable/summary/TableSummaryCell';
import { TableCellProps } from '#/src/components/visualizations/AdBreakdownTable/TableCell';
import { FirstTD } from '#/src/components/visualizations/AdBreakdownTable/td/FirstTD';
import { SecondaryTD } from '#/src/components/visualizations/AdBreakdownTable/td/SecondaryTD';
import { TableProps } from '#/src/components/visualizations/AdBreakdownTable/types';
import { ColumnMeta, getCellSize } from '#/src/components/visualizations/AdBreakdownTable/utils';
import { ColorScale } from '#/src/components/visualizations/utils';
import { useWorkspaceAdsAccount } from '#/src/hooks/useWorkspaceAdsAccount';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';
import { formatValueFull } from '#/src/utils/format/formatValueFull';

export const TableBody: React.FC<
  React.ComponentProps<'tbody'> &
    Pick<
      TableProps,
      | 'width'
      | 'summary'
      | 'breakdown'
      | 'showPlaceholder'
      | 'adsAccountId'
      | 'getAxisFocusedKey'
      | 'setAxisFocusedKey'
      | 'includeThumbnail'
      | 'selectedRows'
      | 'selectedRowsLimit'
      | 'openMedia'
      | 'openData'
    > & {
      id: string;
      rows: Row<any>[];
      rowColorScale: ColorScale;
      onRowsSelection: (items: string[]) => void;
    }
> = React.memo(
  React.forwardRef((props, ref) => {
    const {
      id,
      width,
      rows,
      summary,
      breakdown,
      adsAccountId,
      showPlaceholder,
      getAxisFocusedKey,
      setAxisFocusedKey,
      includeThumbnail,
      selectedRows,
      selectedRowsLimit,
      rowColorScale,
      onRowsSelection,
      openMedia,
      openData,
      ...rest
    } = props;

    const adsAccount = useWorkspaceAdsAccount(adsAccountId);

    return (
      <tbody {...rest} ref={ref}>
        {rows.map((row, rowIndex) => {
          return (
            <tr key={row.id} className={'flex w-fit border-b border-neutral-2'}>
              {row.getVisibleCells().map((cell, cellIndex, cells) => {
                const value = cell.getValue() as string | number;
                const data = cell.row.original;

                const content = showPlaceholder
                  ? undefined
                  : formatValueFull(
                      value,
                      (cell.column.columnDef.meta as ColumnMeta)?.field?.renderFormat,
                      adsAccount?.currency
                    );

                const cellProps: TableCellProps = {
                  id: cell.column.id,
                  rowId: row.id,
                  tableId: id,
                  width: getCellSize(cellIndex, cells, width),
                  isFirst: cellIndex === 0,
                  isLast: cellIndex === cells.length - 1,
                  isFirstRow: rowIndex === 0,
                  isLastRow: rowIndex === rows.length - 1
                };

                return cellIndex === 0 ? (
                  <FirstTD
                    key={cell.id}
                    {...cellProps}
                    className={
                      breakdown && getAxisFocusedKey?.(AxisAssignment.SERIES) === data[breakdown]
                        ? 'bg-gray-100'
                        : ''
                    }
                    data={data}
                    rowColorScale={rowColorScale}
                    onRowsSelection={onRowsSelection}
                    breakdown={breakdown}
                    showPlaceholder={showPlaceholder}
                    includeThumbnail={includeThumbnail}
                    selectedRows={selectedRows}
                    selectedRowsLimit={selectedRowsLimit}
                    openData={openData}
                    openMedia={openMedia}
                    setAxisFocusedKey={setAxisFocusedKey}
                  >
                    {content}
                  </FirstTD>
                ) : (
                  <SecondaryTD
                    key={cell.id}
                    {...cellProps}
                    data={data}
                    breakdown={breakdown}
                    showPlaceholder={showPlaceholder}
                    value={value}
                    summary={summary?.[cell.column.id]}
                  >
                    {content}
                  </SecondaryTD>
                );
              })}
            </tr>
          );
        })}
        {summary ? (
          <tr className={'flex w-fit border-b border-neutral-2'}>
            {rows[0]?.getVisibleCells().map((cell, cellIndex, cells) => {
              return (
                <TableSummaryCell
                  key={`${cell.id}-summary`}
                  tableId={id}
                  id={cell.column.id}
                  renderFormat={(cell.column.columnDef.meta as ColumnMeta)?.field?.renderFormat}
                  width={getCellSize(cellIndex, cells, width)}
                  isFirst={cellIndex === 0}
                  isLast={cellIndex === cells.length - 1}
                  isLastRow={true}
                  summary={summary?.[cell.column.id]}
                  currency={adsAccount?.currency}
                />
              );
            })}
          </tr>
        ) : null}
      </tbody>
    );
  })
);
