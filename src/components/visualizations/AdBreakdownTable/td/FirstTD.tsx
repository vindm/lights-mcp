import React from 'react';
import { classNames, pluralize } from '#/packages/ui';
import { Thumbnail } from '#/src/components/Thumbnail';
import { CellSkeleton } from '#/src/components/visualizations/AdBreakdownTable/CellSkeleton';
import { ItemSelectionCheckbox } from '#/src/components/visualizations/AdBreakdownTable/ItemSelectionCheckbox';
import {
  TableCell,
  TableCellProps
} from '#/src/components/visualizations/AdBreakdownTable/TableCell';
import { TableProps } from '#/src/components/visualizations/AdBreakdownTable/types';
import { ColorScale } from '#/src/components/visualizations/utils';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';
import { Breakdown } from '#/src/types/Breakdown';

export const FirstTD: React.FC<
  TableCellProps &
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
      data: any;
      rowColorScale: ColorScale;
      onRowsSelection: (items: string[]) => void;
    }
> = React.memo((props) => {
  const {
    id,
    rowId,
    tableId,
    isLast,
    isFirstRow,
    isLastRow,
    data,
    rowColorScale,
    onRowsSelection,
    breakdown,
    showPlaceholder,
    setAxisFocusedKey,
    includeThumbnail,
    selectedRows,
    selectedRowsLimit,
    openMedia,
    openData,
    ...rest
  } = props;

  return (
    <TableCell
      id={id}
      rowId={rowId}
      tableId={tableId}
      isFirst
      isLast={isLast}
      isFirstRow={isFirstRow}
      isLastRow={isLastRow}
      {...rest}
      className={classNames(
        rest.className,
        'sm:sticky left-0 z-10 bg-white hover:bg-gray-100 hover:border-l-neutral-2'
      )}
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
              className={'w-12 h-12 mr-2 my-2 rounded select-none'}
              src={data.thumbnailUrl}
              alt={`${data[breakdown]} group's thumbnail`}
              width={48}
              height={48}
              loading={Boolean(showPlaceholder)}
              onClick={() => openMedia?.(data)}
            />
          ) : null}
          <div
            className={classNames(
              'truncate flex-1 flex flex-col justify-center mr-3 py-3',
              openData ? 'cursor-pointer' : ''
            )}
            onClick={openData ? () => openData(data) : undefined}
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
