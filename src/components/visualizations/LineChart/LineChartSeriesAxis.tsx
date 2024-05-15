import React, { useContext } from 'react';
import { Skeleton, classNames } from '#/packages/ui';
import { getAdBreakdownItemsCountLabel } from '#/src/components/AdBreakdown/getAdBreakdownItemsCountLabel';
import { Thumbnail } from '#/src/components/Thumbnail';
import { LineChartContext } from '#/src/components/visualizations/LineChart/LineChartContext';
import { formatBreakdownLabel } from '#/src/components/visualizations/utils';

export const LineChartSeriesAxis = (props) => {
  const { data, keys, margin, dynamicWidth, showPlaceholder, colorScale } = props;

  const { openData, openMedia, includeThumbnail, breakdown } = useContext(LineChartContext);

  return (
    <div
      className='w-full flex flex-1 justify-evenly gap-x-2'
      style={{
        width: dynamicWidth,
        paddingLeft: 0,
        paddingRight: margin.right
      }}
    >
      {keys.map((k) => {
        const firstValue = data.find((d) => d[breakdown] === k);

        return (
          <div
            key={k}
            style={{
              width: (dynamicWidth - margin.right - 24 * (keys.length - 1)) / keys.length
            }}
            className={classNames(
              'flex flex-col flex-1 justify-center items-center truncate justify-center',
              includeThumbnail ? '' : 'cursor-pointer'
            )}
            onClick={includeThumbnail ? undefined : () => openData?.(firstValue)}
          >
            <div
              className={classNames(
                'inline-block relative rounded',
                `border-[2px] border-solid border-${colorScale(k)}`,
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
                  onClick={() => openMedia?.(firstValue)}
                />
              )}
            </div>
            {firstValue && (
              <div
                className={
                  'flex flex-col truncate max-w-full cursor-pointer pt-2 pb-1 gap-y-1 items-center'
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
