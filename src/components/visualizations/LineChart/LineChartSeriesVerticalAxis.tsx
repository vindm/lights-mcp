import React, { useContext, useEffect, useRef } from 'react';
import { classNames } from '#/packages/ui';
import { ChartAxisHeader } from '#/src/components/visualizations/Chart/ChartAxisHeader';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { ChartSeriesSnippet } from '#/src/components/visualizations/Chart/ChartSeriesSnippet';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import { getFieldLabel } from '#/src/components/visualizations/useBreakdownLabel';
import { ColorScale } from '#/src/components/visualizations/utils';
import { useModelFields } from '#/src/hooks/useModelFields';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { Breakdown } from '#/src/types/Breakdown';
import { ModelField } from '#/src/types/ModelField';

export const LineChartSeriesVerticalAxis: React.FC<
  Pick<ChartProps, 'openData' | 'openMedia'> & {
    data: AdBreakdownResult['result'];
    keys: string[];
    left?: number;
    top?: number;
    width: number;
    height: number;
    breakdown: Breakdown | null;
    showPlaceholder: boolean;
    includeThumbnail: boolean;
    isResizing: boolean;
    colorScale: ColorScale;
    xBandwidth: number;
    focusedKey: string | null;
    setFocusedKey(focusedKey?: string | null): void;
    onHandlerMouseDown(e: React.SyntheticEvent): void;
  }
> = React.memo(
  React.forwardRef((props, ref) => {
    const {
      data,
      keys,
      top = 0,
      width,
      height,
      breakdown,
      includeThumbnail,
      showPlaceholder,
      colorScale,
      focusedKey,
      setFocusedKey,
      isResizing,
      openData,
      openMedia,
      onHandlerMouseDown
    } = props;

    const { adsAccountId } = useContext(ChartContext);
    const { modelFieldsMap } = useModelFields(adsAccountId);

    const breakdownField = breakdown && modelFieldsMap?.get(breakdown);
    const label = breakdownField && getFieldLabel(breakdownField);

    const contentRef = useRef<HTMLDivElement>(null);

    const handlePointerMove = (e) => {
      const groupId = e.target.closest('[data-group-id]')?.dataset.groupId;
      setFocusedKey(groupId || null);
    };

    const handleClick = (e) => {
      const groupId = e.target.closest('[data-group-id]')?.dataset.groupId;
      const infoGroupId = e.target.closest('[data-info-group-id]')?.dataset.infoGroupId;
      const pictureGroupId = e.target.closest('[data-picture-group-id]')?.dataset.pictureGroupId;

      const datum = data.find(
        (datum) => datum[breakdown] === (groupId || infoGroupId || pictureGroupId)
      );

      if (!datum) {
        return;
      }

      const method = pictureGroupId ? openMedia : openData;

      method?.(datum);
    };

    useEffect(() => {
      if (focusedKey) {
        const elements = contentRef.current?.querySelectorAll('[data-group-id]');
        elements?.forEach((element) => {
          if (element.getAttribute('data-group-id') === focusedKey) {
            element.scrollIntoView({
              block: 'nearest',
              inline: 'nearest',
              behavior: 'smooth'
            });
          }
        });
      }
    }, [focusedKey]);

    return (
      <div
        ref={ref}
        className={classNames(
          'bg-white h-full flex  flex-col shrink-0 relative',
          focusedKey ? 'z-20' : 'z-40'
        )}
        style={{ width, height, paddingTop: top - 10 }}
      >
        <ChartAxisHeader top={top} label={label} align={'side'} type={0} className={'right-0'} />
        <div
          ref={contentRef}
          className={'flex flex-col flex-1 overflow-y-auto shrink-0 px-2.5'}
          onPointerMove={showPlaceholder ? undefined : handlePointerMove}
          onPointerOut={() => setFocusedKey(null)}
          onClick={showPlaceholder ? undefined : handleClick}
        >
          {keys.map((k) => (
            <LineChartSeriesVerticalAxisTick
              key={k}
              dataKey={k}
              data={data}
              breakdown={breakdown}
              breakdownField={breakdownField}
              showPlaceholder={showPlaceholder}
              includeThumbnail={includeThumbnail}
              colorScale={colorScale}
              focused={focusedKey === k}
              colorOpacity={!focusedKey || focusedKey === k ? 1 : 0.75}
              className={
                focusedKey === k ? 'bg-gray-100 rounded' : 'hover:bg-gray-100 hover:rounded'
              }
            />
          ))}
        </div>
        <Resizer isResizing={isResizing} onMouseDown={onHandlerMouseDown} className={'bottom-4'} />
      </div>
    );
  })
);

const Resizer = (props) => {
  const { className, isResizing, onMouseDown } = props;

  return (
    <div
      className={classNames(
        'group absolute z-10 top-0 left-0 bottom-0 cursor-col-resize select-none touch-none',
        'w-px -ml-1 border-l-4 border-r-4 border-transparent',
        className
      )}
      onMouseDown={onMouseDown}
    >
      <div
        className={classNames(
          'w-px h-full',
          isResizing
            ? 'bg-primary-5 w-1'
            : 'bg-gray-100 group-hover:bg-primary-5/80 group-hover:w-1 transition-all'
        )}
      />
    </div>
  );
};

export const LineChartSeriesVerticalAxisTick: React.FC<{
  data: AdBreakdownResult['result'];
  dataKey: string;
  colorScale: ColorScale;
  showPlaceholder: boolean;
  breakdown: Breakdown | null;
  breakdownField?: ModelField | null;
  includeThumbnail: boolean;
  colorOpacity?: number;
  focused?: boolean;
  className?: string;
}> = React.memo((props) => {
  const {
    data,
    dataKey,
    colorScale,
    showPlaceholder,
    breakdown,
    breakdownField,
    includeThumbnail,
    colorOpacity = 1,
    focused,
    className
  } = props;

  const firstValue = breakdown && data.find((d) => d[breakdown] === dataKey);
  const color = colorScale(dataKey);

  return (
    <ChartSeriesSnippet
      data-group-id={dataKey}
      className={classNames(
        'p-1 transition-bg cursor-pointer -mt-px border-b border-gray-50 [&:last-child]:border-0',
        className
      )}
      truncate
      color={color}
      colorOpacity={colorOpacity}
      focused={focused}
      breakdownField={breakdownField}
      label={dataKey}
      countAdId={firstValue?.countAdId}
      thumbnailUrl={firstValue?.thumbnailUrl}
      includeThumbnail={includeThumbnail}
      showPlaceholder={showPlaceholder}
    />
  );
});
