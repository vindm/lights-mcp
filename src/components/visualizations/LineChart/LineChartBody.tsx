import { Group } from '@visx/group';
import { Line } from '@visx/shape';
import { AnyScaleBand } from '@visx/shape/lib/types';
import React, { Dispatch, SetStateAction, useContext } from 'react';
import { classNames } from '#/packages/ui';
import {
  AreaSeries,
  buildAreaStackedSeries
} from '#/src/components/visualizations/LineChart/AreaSeries';
import { LineChartContext } from '#/src/components/visualizations/LineChart/LineChartContext';
import { LineChartTooltip } from '#/src/components/visualizations/LineChart/LineChartTooltip';
import { LineSeries, buildLineSeries } from '#/src/components/visualizations/LineChart/LineSeries';
import {
  hoveredCircleWidth,
  useLineChartTooltip
} from '#/src/components/visualizations/LineChart/useLineChartTooltip';
import { ModelField } from '#/src/types/ModelField';

export const LineChartBody = React.memo(
  (props: {
    data: any[];
    keys: string[];
    xKey: string;
    yKey: string;
    seriesKey?: string;
    focusedKey?: string | null;
    setFocusedKey: Dispatch<SetStateAction<string | null>>;
    xScale(key: any): number;
    yScale(key: any): number;
    width: number;
    dynamicWidth: number;
    dynamicHeight: number;
    colorScale(key: string): string;
    modelFields?: ModelField[];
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

    const { openData } = useContext(LineChartContext);

    const buildSeries = stacked ? buildAreaStackedSeries : buildLineSeries;
    const { series, ancestors, scales } = buildSeries({
      keys,
      data,
      xKey,
      xScale,
      yKey,
      yScale,
      seriesKey
    });

    const {
      containerRef,
      tooltipData,
      tooltipLeft,
      tooltipTop,
      tooltipOpen,
      cursor,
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
          onClick={() => (tooltipData ? openData?.(tooltipData) : null)}
          className={classNames('relative z-10', tooltipData ? 'cursor-pointer' : '')}
        >
          <Group top={0} left={hoveredCircleWidth / 2}>
            <Line
              x1={cursor?.x}
              x2={cursor?.x}
              y1={0}
              y2={dynamicHeight - hoveredCircleWidth / 2}
              className={classNames('stroke-gray-200', 'pointer-events-none')}
            />

            {stacked ? (
              <AreaSeries
                keys={keys}
                data={data}
                xKey={xKey}
                xScale={xScale}
                yKey={yKey}
                yScale={yScale}
                seriesKey={seriesKey}
                focusedKey={finalFocusedKey}
                focusedXValue={tooltipData?.[xKey]}
                colorScale={colorScale}
              />
            ) : (
              <LineSeries
                keys={keys}
                data={data}
                xKey={xKey}
                xScale={xScale}
                yKey={yKey}
                yScale={yScale}
                seriesKey={seriesKey}
                focusedKey={finalFocusedKey}
                focusedXValue={tooltipData?.[xKey]}
                colorScale={colorScale}
              />
            )}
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
  }
);
