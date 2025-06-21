import React, { memo, useCallback, useMemo } from 'react';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { getBreakdownsPropertyNames } from '#/packages/model-field/utils/getBreakdownsPropertyNames';
import { classNames, pluralize } from '#/packages/ui';
import { CellSkeleton } from '#/src/components/visualizations/AdBreakdownTable/CellSkeleton';
import {
  TableCell,
  TableCellProps
} from '#/src/components/visualizations/AdBreakdownTable/TableCell';
import { FirstTDDropdown } from '#/src/components/visualizations/AdBreakdownTable/td/FirstTDDropdown';
import { TableProps } from '#/src/components/visualizations/AdBreakdownTable/types';
import { ChartThumbnail } from '#/src/components/visualizations/Chart/ChartThumbnail';
import { buildDataAxisKey } from '#/src/components/visualizations/utils';

export const FirstTD: React.FC<
  TableCellProps &
    Pick<
      TableProps,
      'breakdowns' | 'showPlaceholder' | 'includeThumbnail' | 'openMedia' | 'openData'
    > & {
      data: any;
      isFirstFirst: boolean;
      isLastFirst: boolean;
      sticky: boolean;
      left?: string;
      focused?: boolean;
      setFocusedKey?(datum: any): void;
      excludeData?: (breakdowns: Breakdown[], data: any) => void;
      includeData?: (breakdowns: Breakdown[], data: any) => void;
    }
> = memo((props) => {
  const {
    id,
    rowId,
    tableId,
    parentId,
    isLast,
    isFirstRow,
    isLastRow,
    data,
    breakdowns,
    showPlaceholder,
    includeThumbnail,
    openMedia,
    openData,
    excludeData,
    includeData,
    labelClassName,
    isFirstFirst,
    isLastFirst,
    left = 0,
    sticky,
    focused,
    setFocusedKey,
    ...rest
  } = props;

  const finalIncludeThumbnail = includeThumbnail && isFirstFirst;
  const isSubRow = Boolean(parentId);

  const style = useMemo(
    () =>
      sticky
        ? {
            ...rest.style,
            left: `${left}px`
          }
        : rest.style,
    [sticky, left, rest.style]
  );

  const handlePointerOver = useCallback(() => {
    setFocusedKey?.(data);
  }, [setFocusedKey, data]);

  const handlePointerOut = useCallback(() => {
    setFocusedKey?.(null);
  }, [setFocusedKey]);

  const handleThumbnailClick = useCallback(
    () =>
      getBreakdownsPropertyNames(breakdowns).some((breakdown) =>
        [Breakdown.AD_ACCOUNT_ID, Breakdown.AD_ACCOUNT_NAME, Breakdown.PLATFORM].includes(breakdown)
          ? openData?.(data)
          : openMedia?.(data)
      ),
    [breakdowns, data, openData, openMedia]
  );

  const handleContentClick = useCallback(() => openData?.(data), [data, openData]);

  const handleExclude = useCallback(
    () => excludeData?.(breakdowns, data),
    [breakdowns, data, excludeData]
  );

  const handleExcludeOthers = useCallback(
    () => includeData?.(breakdowns, data),
    [breakdowns, data, includeData]
  );

  return (
    <TableCell
      id={id}
      rowId={rowId}
      tableId={tableId}
      isFirst={isFirstFirst}
      isLast={isLast}
      isFirstRow={isFirstRow}
      isLastRow={isLastRow}
      {...rest}
      className={classNames(
        'bg-white ',
        focused ? 'bg-gray-100 border-l-dark-100' : '',
        sticky ? 'sm:sticky left-0 z-10' : '',
        isLastFirst ? 'border-r border-r-dark-100' : '',
        rest.className
      )}
      style={style}
      labelClassName={classNames('h-full', labelClassName)}
      onPointerOver={breakdowns.length ? handlePointerOver : undefined}
      onPointerOut={breakdowns.length ? handlePointerOut : undefined}
    >
      {showPlaceholder ? (
        <CellSkeleton isFirstCell includeThumbnail={finalIncludeThumbnail} />
      ) : (
        <div
          className={classNames(
            'group relative flex flex-1 items-center h-full max-w-full',
            isFirstFirst ? 'truncate' : ''
          )}
        >
          {finalIncludeThumbnail ? (
            <ChartThumbnail
              key={buildDataAxisKey(data, breakdowns)}
              src={data.thumbnailUrl}
              alt={`${buildDataAxisKey(data, breakdowns)} group's thumbnail`}
              width={isSubRow ? 36 : 48}
              height={isSubRow ? 36 : 48}
              className={'ml-3 mr-3 my-2 rounded select-none shrink-0 aspect-square w-auto h-auto'}
              style={{
                width: isSubRow ? 36 : 48,
                height: isSubRow ? 36 : 48
              }}
              breakdowns={breakdowns}
              loading={Boolean(showPlaceholder)}
              onClick={handleThumbnailClick}
            />
          ) : null}
          <div
            className={classNames(
              'py-3 h-full w-full max-w-full overflow-hidden',
              finalIncludeThumbnail ? '' : 'ml-3',
              isLastFirst ? 'mr-3' : '',
              openData ? 'cursor-pointer' : '',
              labelClassName
            )}
            title={props.children}
            onClick={handleContentClick}
          >
            <div className={classNames('flex-1 flex flex-col justify-center')}>
              <p
                className={classNames(
                  'font-medium',
                  isFirstFirst
                    ? 'truncate'
                    : 'line-clamp-2 overflow-ellipsis overflow-hidden max-w-full break-auto',
                  typeof props.children === 'string' && !props.children.includes(' ') && 'break-all'
                )}
              >
                {props.children}
              </p>
              {isFirstFirst && !breakdowns.includes(Breakdown.AD_ID) && data.countAdId && (
                <span className='text-gray-500 truncate'>
                  {data.countAdId} {pluralize(data.countAdId, 'ad')}
                </span>
              )}
            </div>
          </div>
          {isLastFirst ? (
            <FirstTDDropdown
              item={data}
              focused={focused}
              hidden={false}
              openMedia={openMedia}
              openData={openData}
              onExclude={handleExclude}
              onExcludeOthers={handleExcludeOthers}
            />
          ) : null}
        </div>
      )}
    </TableCell>
  );
});
