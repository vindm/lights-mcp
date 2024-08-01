import { AnyScaleBand } from '@visx/shape/lib/types';
import React, { useCallback, useContext } from 'react';
import { BarChartSeries } from '#/src/components/visualizations/BarChart/BarChartSeries';
import { BarChartSeriesAxisBottom } from '#/src/components/visualizations/BarChart/BarChartSeriesAxisBottom';
import { BarChartTooltip } from '#/src/components/visualizations/BarChart/BarChartTooltip';
import { Bar, BarStack } from '#/src/components/visualizations/BarChart/series/types';
import { useBarGroups } from '#/src/components/visualizations/BarChart/series/useBarGroups';
import { useBarsTooltip } from '#/src/components/visualizations/BarChart/useBarsTooltip';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { AnyYScale } from '#/src/components/visualizations/Chart/types';
import { IVisualizationData } from '#/src/components/visualizations/useVisualizationData';
import { ColorScale } from '#/src/components/visualizations/utils';
import { useModelFields } from '#/src/hooks/useModelFields';
import { AxisConfig } from '#/src/types/AdBreakdownChartSettingsModel';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';

export const BarChartBody: React.FC<
  {
    id: string;
    top?: number;
    left?: number;
    width: number;
    height: number;
    stacked?: boolean;
    seriesAxisHeight: number;
    yMax: number;
    keyGroups: string[][];
    xKey: string;
    seriesKey: string | null;
    xBandwidth: number;
    xScale: AnyScaleBand;
    seriesScale: AnyScaleBand;
    yScale: Record<string, AnyYScale>;
    colorScale: ColorScale;
    xColorScale: ColorScale;
    openData: ((item: any) => void) | undefined;
    openMedia: ((item: any) => void) | undefined;
    yAxesSettings: AxisConfig[AxisAssignment.Y];
    focusedSeriesAxisKey?: string;
    setFocusedSeriesAxisKey(key?: string | null): void;
    focusedXAxisKey?: string;
    setFocusedXAxisKey(key?: string | null): void;
  } & Pick<IVisualizationData, 'data' | 'keys' | 'showPlaceholder' | 'includeThumbnail'>
> = (props) => {
  const {
    id,
    width,
    height,
    stacked,
    seriesAxisHeight,
    left = 0,
    top = 0,
    data,
    keys,
    keyGroups,
    xKey,
    focusedXAxisKey,
    focusedSeriesAxisKey,
    setFocusedSeriesAxisKey,
    setFocusedXAxisKey,
    yMax,
    xBandwidth,
    xScale,
    seriesKey,
    seriesScale,
    yScale,
    yAxesSettings,
    colorScale,
    xColorScale,
    showPlaceholder,
    includeThumbnail,
    openData,
    openMedia
  } = props;

  const { adsAccountId, disableToolTip } = useContext(ChartContext);
  const { modelFieldsMap } = useModelFields(adsAccountId);

  const barGroups = useBarGroups({
    data,
    keys,
    keyGroups,
    relative: stacked && yAxesSettings[0]?.relative,
    height: yMax,
    xKey,
    x0Scale: xScale,
    x1Scale: seriesScale,
    colorScale,
    yScale
  });

  const {
    containerRef,
    tooltipOpen,
    tooltipData,
    tooltipLeft,
    tooltipTop,
    handlePointerLeave,
    handleBarsPointerMove
  } = useBarsTooltip({
    barGroups,
    focusedXAxisKey,
    focusedSeriesAxisKey,
    setFocusedXAxisKey,
    setFocusedSeriesAxisKey
  });

  const breakdownField = seriesKey ? modelFieldsMap?.get(seriesKey) : undefined;
  const shouldIncludeThumbnail = breakdownField?.includeThumbnail;

  const focusedBarStack: BarStack | undefined = tooltipData?.barStacks.find((stack) =>
    stack.bars
      ? stack.bars.some((bar) => bar.key === focusedXAxisKey)
      : stack.key === focusedXAxisKey
  );
  const focusedBar: Bar | undefined = focusedBarStack?.bars.find(
    (bar) => bar.key === focusedXAxisKey
  );

  const handlePointerClick = useCallback(
    (e: React.SyntheticEvent) => {
      const barGroupElem: HTMLDivElement | null = (e.target as HTMLDivElement).closest(
        '.bars-group-trigger'
      );
      const barGroupIndex: string | undefined = barGroupElem?.dataset.groupIndex;

      if (typeof barGroupIndex !== 'undefined') {
        openData?.(data[Number(barGroupIndex)]);
      }
    },
    [openData, data]
  );

  return (
    <>
      <div
        ref={containerRef}
        onPointerMove={showPlaceholder || disableToolTip ? undefined : handleBarsPointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={handlePointerClick}
        className={'relative z-10 h-full'}
      >
        <BarChartSeries
          id={id}
          top={top}
          left={left}
          width={width}
          height={height}
          xBandwidth={xBandwidth}
          yMax={yMax}
          barGroups={barGroups}
          focusedBar={focusedBar}
          showPlaceholder={showPlaceholder}
          focusedXAxisKey={focusedXAxisKey}
          focusedSeriesAxisKey={focusedSeriesAxisKey}
        />
        <BarChartSeriesAxisBottom
          data={data}
          width={width}
          left={left}
          height={seriesAxisHeight}
          numTicks={data.length}
          xScale={xScale}
          xBandwidth={xBandwidth}
          xColorScale={xColorScale}
          breakdownField={breakdownField}
          includeThumbnail={includeThumbnail}
          showPlaceholder={showPlaceholder}
          focusedKey={focusedSeriesAxisKey}
          setFocusedKey={setFocusedSeriesAxisKey}
          openData={openData}
          openMedia={openMedia}
        />
      </div>
      <BarChartTooltip
        xKey={xKey}
        data={data}
        stacked={stacked}
        colorScale={colorScale}
        xColorScale={xColorScale}
        isOpen={tooltipOpen}
        includeThumbnail={includeThumbnail}
        shouldIncludeThumbnail={shouldIncludeThumbnail || false}
        barGroup={tooltipData}
        tooltipLeft={tooltipLeft}
        tooltipTop={tooltipTop}
        focusedKey={focusedXAxisKey}
        focusedSeriesAxisKey={focusedSeriesAxisKey}
      />
    </>
  );
};
