import { Row } from '@tanstack/react-table';
import React, { useMemo } from 'react';
import { classNames, pluralize, useWhyDidYouUpdate } from '#/packages/ui';
import { Thumbnail } from '#/src/components/Thumbnail';
import { CellSkeleton } from '#/src/components/visualizations/AdBreakdownTable/CellSkeleton';
import { ItemSelectionCheckbox } from '#/src/components/visualizations/AdBreakdownTable/ItemSelectionCheckbox';
import { TableSummary } from '#/src/components/visualizations/AdBreakdownTable/summary/calcSummary';
import { clusterClassNames } from '#/src/components/visualizations/AdBreakdownTable/summary/clusterClassNames';
import { TableCellSummaryTip } from '#/src/components/visualizations/AdBreakdownTable/summary/TableCellSummaryTip';
import { TableSummaryCell } from '#/src/components/visualizations/AdBreakdownTable/summary/TableSummaryCell';
import { TableCell } from '#/src/components/visualizations/AdBreakdownTable/TableCell';
import { TableProps } from '#/src/components/visualizations/AdBreakdownTable/types';
import { ColumnMeta, getCellSize } from '#/src/components/visualizations/AdBreakdownTable/utils';
import { ColorScale } from '#/src/components/visualizations/utils';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';
import { Breakdown } from '#/src/types/Breakdown';
import { FieldGoalDirection, ModelField } from '#/src/types/ModelField';
import { formatValueFull } from '#/src/utils/format/formatValueFull';

export const TableBody: React.FC<
  React.ComponentProps<'tbody'> &
    Pick<
      TableProps,
      | 'width'
      | 'summary'
      | 'breakdown'
      | 'showPlaceholder'
      | 'adsAccount'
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
      onRowsSelection;
    }
> = React.forwardRef((props, ref) => {
  const {
    id,
    width,
    rows,
    summary,
    breakdown,
    adsAccount,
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

  useWhyDidYouUpdate('TableBody', props);

  return (
    <tbody {...rest} ref={ref}>
      {rows.map((row, rowIndex) => {
        return (
          <tr key={row.id} className={'flex w-fit border-b border-neutral-2'}>
            {row.getVisibleCells().map((cell, cellIndex, cells) => {
              const value = cell.getValue() as string | number;
              const data = cell.row.original;
              const field = (cell.column.columnDef.meta as ColumnMeta)?.field;

              return (
                <TD
                  key={cell.id}
                  id={cell.column.id}
                  tableId={id}
                  width={getCellSize(cellIndex, cells, width)}
                  isFirst={cellIndex === 0}
                  isLast={cellIndex === cells.length - 1}
                  isFirstRow={rowIndex === 0}
                  isLastRow={rowIndex === rows.length - 1}
                  data={data}
                  summary={summary?.[cell.column.id]}
                  field={field}
                  value={value}
                  breakdown={breakdown}
                  showPlaceholder={showPlaceholder}
                  setAxisFocusedKey={setAxisFocusedKey}
                  selectedRows={selectedRows}
                  selectedRowsLimit={selectedRowsLimit}
                  rowColorScale={rowColorScale}
                  includeThumbnail={includeThumbnail}
                  onRowsSelection={onRowsSelection}
                  className={
                    cellIndex === 0 &&
                    breakdown &&
                    getAxisFocusedKey?.(AxisAssignment.SERIES) === data[breakdown]
                      ? 'bg-gray-100'
                      : ''
                  }
                  openData={openData}
                  openMedia={openMedia}
                >
                  {formatValueFull(value, field?.renderFormat, adsAccount?.currency)}
                </TD>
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
                key={cell.id}
                tableId={id}
                id={cell.column.id}
                field={(cell.column.columnDef.meta as ColumnMeta)?.field}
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
});

const TD: React.FC<
  React.ComponentProps<'td'> &
    Pick<
      TableProps,
      | 'breakdown'
      | 'showPlaceholder'
      | 'includeThumbnail'
      | 'setAxisFocusedKey'
      | 'selectedRows'
      | 'selectedRowsLimit'
      | 'openMedia'
      | 'openData'
    > & {
      id: string;
      tableId: TableProps['id'];
      field?: ColumnMeta['field'];
      data: any;
      value: any;
      summary?: TableSummary[ModelField['propertyName']];
      width?: number;
      isFirst: boolean;
      isLast: boolean;
      isFirstRow: boolean;
      isLastRow: boolean;
      rowColorScale: ColorScale;
      onRowsSelection;
    }
> = (props) => {
  const {
    id,
    tableId,
    data,
    value,
    field,
    summary,
    breakdown,
    showPlaceholder,
    setAxisFocusedKey,
    includeThumbnail,
    selectedRows,
    selectedRowsLimit,
    rowColorScale,
    isFirst,
    isLast,
    isFirstRow,
    isLastRow,
    width = 'auto',
    className,
    onRowsSelection,
    openMedia,
    openData,
    ...rest
  } = props;

  useWhyDidYouUpdate('TD', props);

  const cluster =
    (breakdown && summary?.top.find((item) => item[breakdown] === data[breakdown])?.cluster) ?? -1;

  const tip = useMemo(
    () =>
      summary &&
      breakdown &&
      !showPlaceholder && (
        <TableCellSummaryTip
          value={value}
          breakdown={breakdown}
          avg={summary.avg}
          shouldBeMore={summary.goalDirection === FieldGoalDirection.HIGHER}
        />
      ),
    [value, summary, breakdown, showPlaceholder]
  );

  if (isFirst) {
    return (
      <FirstTD
        id={id}
        tableId={tableId}
        breakdown={breakdown}
        selectedRows={selectedRows}
        showPlaceholder={showPlaceholder}
        selectedRowsLimit={selectedRowsLimit}
        setAxisFocusedKey={setAxisFocusedKey}
        includeThumbnail={includeThumbnail}
        width={width}
        tip={tip}
        data={data}
        value={value}
        isLast={isLast}
        isFirstRow={isFirstRow}
        isLastRow={isLastRow}
        rowColorScale={rowColorScale}
        className={classNames(className, clusterClassNames[cluster])}
        onRowsSelection={onRowsSelection}
        openData={openData}
        openMedia={openMedia}
        {...rest}
      />
    );
  }

  return (
    <SecondaryTD
      id={id}
      tableId={tableId}
      isLast={isLast}
      isFirstRow={isFirstRow}
      isLastRow={isLastRow}
      className={classNames(className, clusterClassNames[cluster])}
      width={width}
      tip={tip}
      showPlaceholder={showPlaceholder}
      {...rest}
    />
  );
};

const SecondaryTD: React.FC<
  React.ComponentProps<'td'> & {
    id: string;
    tableId: TableProps['id'];
    tip?: any;
    width?: string | number;
    showPlaceholder: boolean;
    isLast: boolean;
    isFirstRow: boolean;
    isLastRow: boolean;
  }
> = React.memo((props) => {
  const {
    id,
    tableId,
    showPlaceholder,
    isLast,
    isFirstRow,
    isLastRow,
    width = 'auto',
    ...rest
  } = props;

  useWhyDidYouUpdate('SecondaryTD', props);

  return (
    <TableCell
      key={id}
      id={id}
      tableId={tableId}
      isLast={isLast}
      isFirstRow={isFirstRow}
      isLastRow={isLastRow}
      style={{ width }}
      {...rest}
    >
      {showPlaceholder ? (
        <CellSkeleton />
      ) : (
        <span className={'truncate text-gray-800'}>{props.children}</span>
      )}
    </TableCell>
  );
});

const FirstTD: React.FC<
  React.ComponentProps<'td'> &
    Pick<
      TableProps,
      | 'breakdown'
      | 'showPlaceholder'
      | 'includeThumbnail'
      | 'setAxisFocusedKey'
      | 'selectedRows'
      | 'selectedRowsLimit'
      | 'openMedia'
      | 'openData'
    > & {
      id: string;
      tableId: TableProps['id'];
      tip?: any;
      cluster?: number;
      data: any;
      width?: number;
      isLast: boolean;
      isFirstRow: boolean;
      isLastRow: boolean;
      rowColorScale: ColorScale;
      onRowsSelection;
    }
> = React.memo((props) => {
  const {
    id,
    tableId,
    data,
    tip,
    breakdown,
    showPlaceholder,
    setAxisFocusedKey,
    includeThumbnail,
    selectedRows,
    selectedRowsLimit,
    rowColorScale,
    isLast,
    isFirstRow,
    isLastRow,
    width = 'auto',
    onRowsSelection,
    openMedia,
    openData,
    ...rest
  } = props;

  useWhyDidYouUpdate('FirstTD', props);

  return (
    <TableCell
      key={id}
      id={id}
      tableId={tableId}
      isFirst
      isLast={isLast}
      isFirstRow={isFirstRow}
      isLastRow={isLastRow}
      style={{ width }}
      tip={tip}
      onPointerOver={
        breakdown
          ? () => {
              setAxisFocusedKey?.(AxisAssignment.SERIES, data[breakdown]);
            }
          : undefined
      }
      onPointerOut={
        breakdown
          ? () => {
              setAxisFocusedKey?.(AxisAssignment.SERIES, null);
            }
          : undefined
      }
      {...rest}
    >
      {showPlaceholder || !breakdown ? (
        <CellSkeleton isFirstCell includeThumbnail={includeThumbnail} />
      ) : (
        <div className={'flex flex-1 truncate items-center'}>
          <div className={'mx-3 my-2'}>
            <ItemSelectionCheckbox
              item={data}
              // isDisabled={disabled}
              limit={selectedRowsLimit}
              color={rowColorScale(data[breakdown])}
              breakdown={breakdown}
              visualizedItems={selectedRows}
              onVisualizedItemsChanged={onRowsSelection}
            />
          </div>
          {includeThumbnail ? (
            <Thumbnail
              key={data.thumbnailUrl}
              className={'w-12 h-12 mr-2 my-2 rounded'}
              src={data.thumbnailUrl}
              width={48}
              height={48}
              loading={showPlaceholder}
              onClick={() => openMedia?.(data)}
            />
          ) : null}
          <div
            className='truncate cursor-pointer flex-1 flex flex-col justify-center mr-3 py-3'
            onClick={() => openData?.(data)}
          >
            <span className={'truncate font-medium'}>{props.children}</span>
            {breakdown !== Breakdown.AD_ID && data.countAdId && (
              <span className='text-gray-500'>
                {data.countAdId} {pluralize(data.countAdId, 'ad')}
              </span>
            )}
          </div>
        </div>
      )}
    </TableCell>
  );
});
