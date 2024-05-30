import React, { useContext, useEffect, useRef } from 'react';
import { Skeleton, classNames } from '#/packages/ui';
import { getAdBreakdownItemsCountLabel } from '#/src/components/AdBreakdown/getAdBreakdownItemsCountLabel';
import { Thumbnail } from '#/src/components/Thumbnail';
import { AxisHeader } from '#/src/components/visualizations/Chart/AxisHeader';
import { LineChartContext } from '#/src/components/visualizations/LineChart/LineChartContext';
import { formatBreakdownLabel, placeholderColorScale } from '#/src/components/visualizations/utils';
import { useModelFields } from '#/src/hooks/useModelFields';

export const LineChartSeriesVerticalAxis = (props) => {
  const {
    data,
    keys,
    left = 0,
    top = 0,
    width,
    height,
    showPlaceholder,
    colorScale,
    focusedKey,
    setFocusedKey
  } = props;

  const { breakdown, adsAccount } = useContext(LineChartContext);

  const { modelFieldsMap } = useModelFields(adsAccount?.id);
  const breakdownField = modelFieldsMap?.get(breakdown);

  return (
    <div
      className='bg-white h-full flex flex-col shrink-0 pl-0 relative'
      style={{ width, height, marginLeft: left, paddingTop: top - 10 }}
    >
      <AxisHeader top={top} label={breakdownField?.name} align={'side'} type={0} />
      <div className={'flex flex-col flex-1 overflow-y-scroll shrink-0 pl-1.5'}>
        {keys.map((k) => (
          <LineChartSeriesVerticalAxisTick
            key={k}
            dataKey={k}
            data={data}
            showPlaceholder={showPlaceholder}
            colorScale={colorScale}
            focusedKey={focusedKey}
            setFocusedKey={setFocusedKey}
          />
        ))}
      </div>
    </div>
  );
};

export const LineChartSeriesVerticalAxisTick = (props) => {
  const { data, dataKey, colorScale, showPlaceholder, focusedKey, setFocusedKey } = props;

  const { openData, openMedia, includeThumbnail, breakdown } = useContext(LineChartContext);

  const firstValue = data.find((d) => d[breakdown] === dataKey);
  const focused = focusedKey === dataKey;
  const color = !focusedKey || focused ? colorScale(dataKey) : placeholderColorScale(dataKey);

  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (focused) {
      ref.current?.scrollIntoView({
        block: 'nearest',
        inline: 'nearest',
        behavior: 'smooth'
      });
    }
  }, [focused]);

  return (
    <div
      ref={ref}
      className={classNames(
        'flex shrink-0 items-center truncate cursor-pointer px-1.5 py-1.5 rounded transition-all gap-x-2',
        focused ? 'bg-gray-100' : 'hover:bg-gray-100'
      )}
      onClick={() => openData?.(firstValue)}
      onMouseEnter={() => setFocusedKey(dataKey)}
      onMouseLeave={() => setFocusedKey((prev) => (prev === dataKey ? null : prev))}
    >
      <div
        className={classNames(
          'inline-block relative rounded transition-all',
          `border-[2px] border-solid border-${color}`,
          { 'w-full': !includeThumbnail }
        )}
      >
        {includeThumbnail && (
          <Thumbnail
            width={24}
            height={24}
            loading={showPlaceholder}
            className={classNames('m-px w-6 h-6 rounded')}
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
            'flex flex-1 flex-col truncate max-w-full cursor-pointer gap-y-0.5 justify-center'
          }
          onClick={includeThumbnail ? () => openData?.(firstValue) : undefined}
        >
          <Skeleton active={showPlaceholder} width={'100%'}>
            <span className='text-[11px] truncate font-sans font-medium w-full leading-[14px]'>
              {includeThumbnail
                ? firstValue[breakdown]
                : formatBreakdownLabel(breakdown, firstValue[breakdown])}
            </span>
          </Skeleton>
          <Skeleton active={showPlaceholder} width={'33%'}>
            <span className='text-xs truncate font-sans font-medium text-gray-500 max-w-full leading-[14px]'>
              {showPlaceholder
                ? '10 ads'
                : firstValue.countAdId > 1
                  ? getAdBreakdownItemsCountLabel(firstValue as { countAdId: number })
                  : ''}
            </span>
          </Skeleton>
        </div>
      )}
    </div>
  );
};
