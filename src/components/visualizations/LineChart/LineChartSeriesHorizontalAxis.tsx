import React, { useContext } from 'react';
import { Skeleton, classNames } from '#/packages/ui';
import { getAdBreakdownItemsCountLabel } from '#/src/components/AdBreakdown/getAdBreakdownItemsCountLabel';
import { Thumbnail } from '#/src/components/Thumbnail';
import { LineChartContext } from '#/src/components/visualizations/LineChart/LineChartContext';
import { formatBreakdownLabel, placeholderColorScale } from '#/src/components/visualizations/utils';

export const LineChartSeriesHorizontalAxis = (props) => {
  const {
    data,
    keys,
    margin,
    dynamicWidth,
    showPlaceholder,
    colorScale,
    focusedKey,
    setFocusedKey
  } = props;

  const { openData, openMedia, includeThumbnail, breakdown } = useContext(LineChartContext);

  return (
    <div
      className='w-full flex flex-1 justify-evenly'
      style={{
        width: dynamicWidth,
        paddingLeft: 0,
        paddingRight: margin.right
      }}
    >
      {keys.map((k) => {
        const firstValue = data.find((d) => d[breakdown] === k);
        const focused = focusedKey === k;
        const color = !focusedKey || focused ? colorScale(k) : placeholderColorScale(k);

        return (
          <div
            key={k}
            style={{
              width: (dynamicWidth - margin.right - 24 * (keys.length - 1)) / keys.length
            }}
            className={classNames(
              'flex flex-col flex-1 justify-center items-center truncate cursor-pointer pt-2 px-2 rounded transition-all',
              focused ? 'bg-gray-100' : 'hover:bg-gray-100'
            )}
            onClick={() => openData?.(firstValue)}
            onMouseEnter={() => setFocusedKey(k)}
            onMouseLeave={() => setFocusedKey((prev) => (prev === k ? null : prev))}
          >
            <div
              className={classNames(
                'inline-block relative rounded transition-all',
                `border-[2px] border-solid border-${color}`,
                `outline outline-${color}`,
                focused ? `outline-2` : 'outline-0',
                { 'w-full': !includeThumbnail }
              )}
            >
              {includeThumbnail && (
                <Thumbnail
                  width={48}
                  height={48}
                  loading={showPlaceholder}
                  className={classNames('m-px w-12 h-12 rounded')}
                  src={firstValue?.thumbnailUrl}
                  onClick={(e) => {
                    e.stopPropagation();
                    openMedia?.(firstValue);
                  }}
                />
              )}
            </div>
            {firstValue && (
              <div
                className={
                  'flex flex-col truncate max-w-full cursor-pointer pt-2 pb-2 gap-y-1 items-center'
                }
                onClick={includeThumbnail ? () => openData?.(firstValue) : undefined}
              >
                <Skeleton active={showPlaceholder}>
                  <span className='text-xs truncate text-center font-sans font-medium max-w-full leading-[13.5px]'>
                    {includeThumbnail
                      ? firstValue[breakdown]
                      : formatBreakdownLabel(breakdown, firstValue[breakdown])}
                  </span>
                </Skeleton>
                {includeThumbnail ? null : (
                  <Skeleton active={showPlaceholder}>
                    <span className='text-xs truncate text-center font-sans font-medium text-gray-500 max-w-full leading-[13.5px]'>
                      {showPlaceholder
                        ? '10 ads'
                        : getAdBreakdownItemsCountLabel(firstValue as { countAdId: number })}
                    </span>
                  </Skeleton>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
