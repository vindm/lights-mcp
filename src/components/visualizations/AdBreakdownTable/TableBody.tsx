import { Row } from '@tanstack/react-table';
import React, { useContext } from 'react';
import { classNames } from '#/packages/ui';
import { AdBreakdownTableContext } from '#/src/components/visualizations/AdBreakdownTable/AdBreakdownTableContext';
import { TableSummaryCell } from '#/src/components/visualizations/AdBreakdownTable/summary/TableSummaryCell';
import { TableCellProps } from '#/src/components/visualizations/AdBreakdownTable/TableCell';
import { FirstTD } from '#/src/components/visualizations/AdBreakdownTable/td/FirstTD';
import { SecondaryTD } from '#/src/components/visualizations/AdBreakdownTable/td/SecondaryTD';
import { TableProps } from '#/src/components/visualizations/AdBreakdownTable/types';
import { ColumnMeta, getCellSize } from '#/src/components/visualizations/AdBreakdownTable/utils';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';

export const TableBody: React.FC<
  React.ComponentProps<'tbody'> &
    Pick<
      TableProps,
      | 'width'
      | 'summary'
      | 'breakdown'
      | 'showPlaceholder'
      | 'getAxisFocusedKey'
      | 'setAxisFocusedKey'
      | 'includeThumbnail'
      | 'openMedia'
      | 'openData'
      | 'excludeData'
    > & {
      rows: Row<any>[];
    }
> = React.forwardRef((props, ref) => {
  const {
    width,
    rows,
    summary,
    breakdown,
    showPlaceholder,
    getAxisFocusedKey,
    setAxisFocusedKey,
    includeThumbnail,
    openMedia,
    openData,
    excludeData,
    ...rest
  } = props;

  const { id, currency, compareMetrics } = useContext(AdBreakdownTableContext);

  return (
    <tbody {...rest} ref={ref}>
      {rows.map((row, rowIndex) => {
        return (
          <React.Fragment key={row.id}>
            <tr className={'flex w-fit border-b border-neutral-200'}>
              {row.getVisibleCells().map((cell, cellIndex, cells) => {
                const data = cell.row.original;

                const content = showPlaceholder
                  ? undefined
                  : cell.column.columnDef.cell(cell.getContext());

                const cellProps: TableCellProps = {
                  id: cell.column.id,
                  rowId: row.id,
                  tableId: id,
                  data,
                  breakdown,
                  showPlaceholder,
                  width: getCellSize(cellIndex, cells, width),
                  isFirst: cellIndex === 0,
                  isLast: cellIndex === cells.length - 1,
                  isFirstRow: rowIndex === 0,
                  isLastRow: rowIndex === rows.length - 1
                };

                return cellIndex === 0 ? (
                  row.depth > 0 ? (
                    <FirstTD key={cell.id} {...cellProps} labelClassName={'justify-end'}>
                      {content}
                    </FirstTD>
                  ) : (
                    <FirstTD
                      key={cell.id}
                      {...cellProps}
                      className={
                        breakdown && getAxisFocusedKey?.(AxisAssignment.SERIES) === data[breakdown]
                          ? 'bg-gray-100'
                          : ''
                      }
                      includeThumbnail={includeThumbnail}
                      openData={openData}
                      openMedia={openMedia}
                      excludeData={excludeData}
                      setAxisFocusedKey={setAxisFocusedKey}
                      // canExpand={row.getCanExpand()}
                      // getToggleExpandedHandler={row.getToggleExpandedHandler}
                      // isExpanded={row.getIsExpanded()}
                    >
                      {content}
                    </FirstTD>
                  )
                ) : (
                  <SecondaryTD
                    key={cell.id}
                    {...cellProps}
                    value={cell.getValue()}
                    summary={summary?.[cell.column.id.replace('_current', '')]}
                    className={classNames({
                      'border-r border-r-neutral-100':
                        cell.column.id.endsWith('_prev_change_rate') ||
                        compareMetrics[cells[cellIndex + 1]?.column.id.replace('_current', '')]
                    })}
                  >
                    {content}
                  </SecondaryTD>
                );
              })}
            </tr>
          </React.Fragment>
        );
      })}
      {summary ? (
        <tr className={'flex w-fit border-b border-neutral-200'}>
          {rows[0]?.getVisibleCells().map((cell, cellIndex, cells) => {
            return (
              <TableSummaryCell
                key={`${cell.id}-summary`}
                tableId={id}
                id={cell.column.id.replace('_current', '')}
                renderFormat={(cell.column.columnDef.meta as ColumnMeta)?.field?.renderFormat}
                width={getCellSize(cellIndex, cells, width)}
                isFirst={cellIndex === 0}
                isLast={cellIndex === cells.length - 1}
                isLastRow={true}
                summary={summary?.[cell.column.id.replace('_current', '')]}
                currency={currency}
              />
            );
          })}
        </tr>
      ) : null}
    </tbody>
  );
});
