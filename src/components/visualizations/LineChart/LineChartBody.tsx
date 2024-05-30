import { Group } from '@visx/group';
import { Line } from '@visx/shape';
import React, { Dispatch, SetStateAction, useContext, useMemo } from 'react';
import { classNames, useWhyDidYouUpdate } from '#/packages/ui';
import { LineChartContext } from '#/src/components/visualizations/LineChart/LineChartContext';
import { LineChartTooltip } from '#/src/components/visualizations/LineChart/LineChartTooltip';
import { AreaSeries } from '#/src/components/visualizations/LineChart/series/AreaSeries';
import { buildAreaStackedSeries } from '#/src/components/visualizations/LineChart/series/buildAreaStackedSeries';
import { buildLineSeries } from '#/src/components/visualizations/LineChart/series/buildLineSeries';
import { LineSeries } from '#/src/components/visualizations/LineChart/series/LineSeries';
import { Data, SeriesConfig } from '#/src/components/visualizations/LineChart/types';
import {
  hoveredCircleWidth,
  useLineChartTooltip
} from '#/src/components/visualizations/LineChart/useLineChartTooltip';
import { ModelFieldsMap } from '#/src/hooks/useModelFields';
import { ModelField } from '#/src/types/ModelField';

export const LineChartBody = (props: {
  data: Data[];
  keys: string[];
  xKey: string;
  yKey: string;
  seriesKey: string | null;
  focusedKey?: string | null;
  setFocusedKey: Dispatch<SetStateAction<string | null>>;
  xScale(key: any): number;
  yScale(key: any): number;
  colorScale(key: string): string;
  width: number;
  dynamicWidth: number;
  dynamicHeight: number;
  firstMeasurementLabel?: string;
  showPlaceholder?: boolean;
  stacked?: boolean;
}) => {
  const {
    keys,
    data,
    xKey,
    xScale,
    yKey,
    yScale,
    seriesKey,
    width,
    dynamicWidth,
    dynamicHeight,
    focusedKey,
    setFocusedKey,
    colorScale,
    firstMeasurementLabel,
    stacked,
    showPlaceholder
  } = props;

  useWhyDidYouUpdate('body', props);

  const { openData } = useContext(LineChartContext);

  const buildSeries = stacked ? buildAreaStackedSeries : buildLineSeries;
  const { series, ancestors, scales } = useMemo(
    () =>
      buildSeries({
        keys,
        data,
        xKey,
        xScale,
        yKey,
        yScale,
        seriesKey
      }),
    [keys, data, xKey, xScale, yKey, yScale, seriesKey]
  );

  const {
    containerRef,
    tooltipData,
    tooltipLeft,
    tooltipTop,
    tooltipOpen,
    handleMouseOver,
    handleMouseLeave
  } = useLineChartTooltip({
    series,
    ancestors,
    scales,
    data,
    xKey,
    yKey,
    seriesKey,
    xScale,
    yScale,
    dynamicWidth,
    dynamicHeight,
    focusedKey,
    setFocusedKey
  });

  const finalFocusedKey = (seriesKey && tooltipData?.[seriesKey]) || focusedKey;

  return (
    <>
      <svg
        ref={containerRef}
        width={dynamicWidth}
        height={dynamicHeight}
        viewBox={`0 0 ${dynamicWidth} ${dynamicHeight}`}
        onPointerMove={handleMouseOver}
        onPointerLeave={handleMouseLeave}
        pointerEvents={'bounding-box'}
        onClick={tooltipData ? () => openData?.(tooltipData) : undefined}
        className={classNames('relative z-10', tooltipData ? 'cursor-pointer' : '')}
      >
        <Group top={0} left={hoveredCircleWidth / 2}>
          {stacked ? (
            <AreaSeries
              series={series}
              ancestors={ancestors}
              scales={scales}
              focusedKey={finalFocusedKey}
              focusedXValue={tooltipData?.[xKey]}
              colorScale={colorScale}
            />
          ) : (
            <LineSeries
              series={series}
              ancestors={ancestors}
              scales={scales}
              focusedKey={finalFocusedKey}
              focusedXValue={tooltipData?.[xKey]}
              colorScale={colorScale}
            />
          )}
          {tooltipData ? (
            <Line
              x1={tooltipData ? xScale(tooltipData.x) : 0}
              x2={tooltipData ? xScale(tooltipData.x) : 0}
              y1={0}
              y2={dynamicHeight - hoveredCircleWidth / 2}
              className={classNames('stroke-black/10', 'pointer-events-none')}
            />
          ) : null}
          {tooltipData ? (
            <Line
              x1={0}
              x2={dynamicWidth - hoveredCircleWidth / 2}
              y1={tooltipData ? yScale(tooltipData.y) : 0}
              y2={tooltipData ? yScale(tooltipData.y) : 0}
              className={classNames('stroke-black/10', 'pointer-events-none')}
            />
          ) : null}
          {focusedKey ? <use xlinkHref={`#${focusedKey}`} /> : null}
        </Group>
      </svg>

      {showPlaceholder ? null : (
        <LineChartTooltip
          tooltipOpen={tooltipOpen}
          tooltipData={tooltipData}
          tooltipLeft={tooltipLeft}
          tooltipTop={tooltipTop}
          width={width}
          xKey={xKey}
          yKey={yKey}
          xScale={xScale}
          label={firstMeasurementLabel}
        />
      )}
    </>
  );
};
