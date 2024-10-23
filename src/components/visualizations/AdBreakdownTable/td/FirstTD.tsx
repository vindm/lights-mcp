import React, { useContext } from 'react';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { normalizeBreakdownTitle } from '#/packages/model-field/utils/normalizeBreakdownTitle';
import { classNames, pluralize } from '#/packages/ui';
import { AdBreakdownTableContext } from '#/src/components/visualizations/AdBreakdownTable/AdBreakdownTableContext';
import { CellSkeleton } from '#/src/components/visualizations/AdBreakdownTable/CellSkeleton';
import { ItemSelectionCheckbox } from '#/src/components/visualizations/AdBreakdownTable/ItemSelectionCheckbox';
import {
  TableCell,
  TableCellProps
} from '#/src/components/visualizations/AdBreakdownTable/TableCell';
import { TableProps } from '#/src/components/visualizations/AdBreakdownTable/types';
import { ChartThumbnail } from '#/src/components/visualizations/Chart/ChartThumbnail';
import { ColorScale } from '#/src/components/visualizations/utils';
import { useModelAdsAccounts } from '#/src/hooks/AdBreakdownModel/useModelAdsAccount';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';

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

  const { id, adsAccountIds } = useContext(AdBreakdownTableContext);
  const adsAccounts = useModelAdsAccounts(id, adsAccountIds);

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
            <ChartThumbnail
              key={data[breakdown]}
              breakdown={breakdown}
              onClick={() =>
                [Breakdown.AD_ACCOUNT_ID, Breakdown.AD_ACCOUNT_NAME, Breakdown.PLATFORM].includes(
                  breakdown
                )
                  ? openData?.(data)
                  : openMedia?.(data)
              }
              className={'w-12 h-12 mr-2 my-2 rounded select-none'}
              src={data.thumbnailUrl}
              alt={`${data[breakdown]} group's thumbnail`}
              width={48}
              height={48}
              loading={Boolean(showPlaceholder)}
            />
          ) : null}
          <div
            className={classNames(
              'truncate flex-1 flex flex-col justify-center mr-3 py-3',
              openData ? 'cursor-pointer' : ''
            )}
            onClick={openData ? () => openData(data) : undefined}
          >
            <span className={'truncate font-medium'}>
              {normalizeBreakdownTitle({
                data,
                adsAccounts,
                propertyName: breakdown,
                title: props.children
              })}
            </span>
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
