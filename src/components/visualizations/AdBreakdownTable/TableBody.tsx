import { Row } from '@tanstack/react-table';
import React, { useContext, useMemo } from 'react';
import { shouldIncludeThumbnail } from '#/packages/model/hooks/AdBreakdownModel/utils';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { classNames } from '#/packages/ui';
import { AdBreakdownTableContext } from '#/src/components/visualizations/AdBreakdownTable/AdBreakdownTableContext';
import { TableSummaryCell } from '#/src/components/visualizations/AdBreakdownTable/summary/TableSummaryCell';
import { TableCellProps } from '#/src/components/visualizations/AdBreakdownTable/TableCell';
import { FirstTD } from '#/src/components/visualizations/AdBreakdownTable/td/FirstTD';
import { SecondaryTD } from '#/src/components/visualizations/AdBreakdownTable/td/SecondaryTD';
import { TableProps } from '#/src/components/visualizations/AdBreakdownTable/types';
import { ColumnMeta, getCellSize } from '#/src/components/visualizations/AdBreakdownTable/utils';
import { buildDataAxisKey } from '#/src/components/visualizations/utils';

export const TableBody: React.FC<
  React.ComponentProps<'tbody'> &
    Pick<
      TableProps,
      'width' | 'summary' | 'showPlaceholder' | 'openMedia' | 'openData' | 'excludeData'
    > & {
      focusedKey;
      setFocusedKey;
      rows: Row<any>[];
    }
> = React.forwardRef((props, ref) => {
  const {
    width,
    rows,
    summary,
    showPlaceholder,
    openMedia,
    openData,
    excludeData,
    includeData,
    focusedKey,
    setFocusedKey,
    disableUI,
    ...rest
  } = props;

  const { id, currency, compareMetrics, breakdowns, adsAccountIds, focusedExternally } =
    useContext(AdBreakdownTableContext);

  const tableBreakdowns = useMemo(
    () => (breakdowns?.length === 0 ? [Breakdown.NONE] : breakdowns),
    [breakdowns]
  );

  const { modelFieldsMap } = useModelFieldsByAdsAccountIds(adsAccountIds);

  const withThumbnail = shouldIncludeThumbnail(tableBreakdowns, modelFieldsMap);

  return (
    <tbody {...rest} ref={ref}>
      {rows.map((row, rowIndex) => {
        return (
          <React.Fragment key={row.id}>
            <tr
              className={'group/row flex w-fit'}
              data-testid={'table-row'}
              data-group-index={row.id}
            >
              {row.getVisibleCells().map((cell, cellIndex, cells) => {
                const data = cell.row.original;
                const loading = cells[0].getValue() === 'LOADING';

                const content =
                  showPlaceholder || cell.getIsPlaceholder() || loading
                    ? undefined
                    : cell.column.columnDef.cell(cell.getContext());

                const left =
                  cellIndex === 0
                    ? 0
                    : cells
                        .slice(0, cellIndex)
                        .reduce((acc, cell) => acc + cell?.column.getSize() || 0, 0);

                const cellProps: TableCellProps = {
                  id: cell.column.id,
                  rowId: cell.row.id,
                  tableId: id,
                  parentId: cell.row.parentId,
                  data,
                  breakdowns,
                  children: content,
                  showPlaceholder: showPlaceholder || loading,
                  width: getCellSize(cellIndex, cells, width),
                  isFirst: cellIndex === 0,
                  isLast: cellIndex === cells.length - 1,
                  isFirstRow: rowIndex === 0,
                  isLastRow: rowIndex === rows.length - 1
                };

                return tableBreakdowns.includes(cell.column.id) ? (
                  <FirstTD
                    key={cell.id}
                    {...cellProps}
                    focused={focusedKey === buildDataAxisKey(cell.row.original, breakdowns)}
                    className={classNames(
                      focusedKey === buildDataAxisKey(cell.row.original, breakdowns)
                        ? {
                            'bg-gray-100/50 border-l-dark-100': focusedExternally,
                            'bg-gray-100 border-l-dark-100': !focusedExternally
                          }
                        : '',
                      cellIndex === 0 ? '' : 'line-clamp-2',
                      'border-b border-b-neutral-200'
                    )}
                    sticky={!disableUI && cellIndex === 0}
                    includeThumbnail={cellIndex === 0 && withThumbnail}
                    left={left}
                    isFirstFirst={tableBreakdowns[0] === cell.column.id}
                    isLastFirst={tableBreakdowns[tableBreakdowns.length - 1] === cell.column.id}
                    openData={openData}
                    openMedia={openMedia}
                    excludeData={excludeData}
                    includeData={includeData}
                    setFocusedKey={setFocusedKey}
                  />
                ) : (
                  <SecondaryTD
                    key={cell.id}
                    {...cellProps}
                    value={cell.getValue()}
                    summary={summary?.[cell.column.id.replace('_current', '')]}
                    className={classNames(
                      {
                        'border-r border-r-neutral-200':
                          tableBreakdowns[tableBreakdowns.length - 1] === cell.column.id ||
                          cell.column.id.endsWith('_prev_change_rate') ||
                          compareMetrics[cells[cellIndex + 1]?.column.id.replace('_current', '')]
                      },
                      'border-b border-b-neutral-200'
                    )}
                  />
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
