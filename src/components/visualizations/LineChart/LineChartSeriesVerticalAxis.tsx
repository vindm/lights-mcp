import React, { useContext, useEffect, useRef } from 'react';
import { classNames } from '#/packages/ui';
import { ChartAxisHeader } from '#/src/components/visualizations/Chart/ChartAxisHeader';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { ChartSeriesSnippet } from '#/src/components/visualizations/Chart/ChartSeriesSnippet';
import { getFieldLabel } from '#/src/components/visualizations/useBreakdownLabel';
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
    setFocusedKey,
    breakdown,
    includeThumbnail,
    openData,
    openMedia
  } = props;

  const { adsAccountId } = useContext(ChartContext);
  const { modelFieldsMap } = useModelFields(adsAccountId);
  const breakdownField = modelFieldsMap?.get(breakdown);

  return (
    <div
      className='bg-white h-full flex flex-col shrink-0 pl-0 relative z-20'
      style={{ width, height, marginLeft: left, paddingTop: top - 10 }}
    >
      <ChartAxisHeader top={top} label={getFieldLabel(breakdownField)} align={'side'} type={0} />
      <div
        className={'flex flex-col flex-1 overflow-y-auto shrink-0 px-2.5'}
        onMouseLeave={() => setFocusedKey(null)}
      >
        {keys.map((k) => (
          <LineChartSeriesVerticalAxisTick
            key={k}
            dataKey={k}
            data={data}
            showPlaceholder={showPlaceholder}
            breakdownField={breakdownField}
            colorScale={colorScale}
            focusedKey={focusedKey}
            setFocusedKey={setFocusedKey}
            openMedia={openMedia}
            openData={openData}
            breakdown={breakdown}
            includeThumbnail={includeThumbnail}
          />
        ))}
      </div>
    </div>
  );
};

export const LineChartSeriesVerticalAxisTick = (props) => {
  const {
    data,
    dataKey,
    colorScale,
    showPlaceholder,
    focusedKey,
    setFocusedKey,
    openMedia,
    openData,
    breakdown,
    breakdownField,
    includeThumbnail
  } = props;

  const firstValue = data.find((d) => d[breakdown] === dataKey);
  const focused = focusedKey === dataKey;
  const color = colorScale(dataKey);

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
    <ChartSeriesSnippet
      ref={ref}
      className={classNames(
        'p-1 transition-bg cursor-pointer',
        focused ? 'bg-gray-100 rounded' : 'hover:bg-gray-100 hover:rounded',
        '-mt-px border-b border-gray-50 [&:last-child]:border-0'
      )}
      truncate
      color={color}
      colorOpacity={!focusedKey || focused ? 1 : 0.2}
      breakdownField={breakdownField}
      label={firstValue?.[breakdown]}
      countAdId={firstValue?.countAdId}
      thumbnailUrl={firstValue?.thumbnailUrl}
      includeThumbnail={includeThumbnail}
      showPlaceholder={showPlaceholder}
      onClick={showPlaceholder ? undefined : () => openData?.(firstValue)}
      onPointerOver={showPlaceholder ? undefined : () => setFocusedKey(dataKey)}
      onPointerOut={
        showPlaceholder
          ? undefined
          : () => setFocusedKey(dataKey === focusedKey ? null : focusedKey)
      }
      onPictureClick={
        showPlaceholder
          ? undefined
          : (e) => {
              e.stopPropagation();
              openMedia?.(firstValue);
            }
      }
      onInfoClick={
        showPlaceholder
          ? undefined
          : (e) => {
              e.stopPropagation();
              openData?.(firstValue);
            }
      }
    />
  );
};
