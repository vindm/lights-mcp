import { TickFormatter } from '@visx/axis';
import { ScaleTime } from 'd3-scale';
import React, { memo, useCallback, useContext } from 'react';
import { classNames } from '#/packages/ui';
import { ChartAxisGuidelines } from '#/src/components/visualizations/Chart/ChartAxisGuidelines';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { ChartYAxis } from '#/src/components/visualizations/Chart/ChartYAxis';
import { AnyYScale, ChartProps } from '#/src/components/visualizations/Chart/types';
import { LineChartBody } from '#/src/components/visualizations/LineChart/LineChartBody';
import { LineChartSeriesHorizontalAxis } from '#/src/components/visualizations/LineChart/LineChartSeriesHorizontalAxis';
import { LineChartSeriesVerticalAxis } from '#/src/components/visualizations/LineChart/LineChartSeriesVerticalAxis';
import { LineChartTooltip } from '#/src/components/visualizations/LineChart/LineChartTooltip';
import { LineChartXBottomAxis } from '#/src/components/visualizations/LineChart/LineChartXBottomAxis';
import { SeriesConfig } from '#/src/components/visualizations/LineChart/types';
import { useLineChartTooltip } from '#/src/components/visualizations/LineChart/useLineChartTooltip';
import { IVisualizationData } from '#/src/components/visualizations/useVisualizationData';
import { ColorScale } from '#/src/components/visualizations/utils';
import { useVisualizationFocusedAxesState } from '#/src/hooks/AdBreakdownModel/visualization/useVisualizationFocusedAxesState';
import {
  SeriesAxisConfig,
  XAxisConfig,
  YAxisConfig
} from '#/src/types/AdBreakdownChartSettingsModel';
import { AxisAssignment, TimeBucket } from '#/src/types/AdBreakdownModel';

export const LineChartContent = memo(
  (
    props: Pick<ChartProps, 'id' | 'width' | 'height' | 'openMedia' | 'openData'> &
      Pick<
        IVisualizationData,
        | 'data'
        | 'keys'
        | 'loadedBreakdown'
        | 'showPlaceholder'
        | 'includeThumbnail'
        | 'seriesAxisColumns'
        | 'settingsModel'
      > &
      SeriesConfig<number> & {
        xKey?: string;
        yKey?: string;
        seriesKey?: string;
        yMax: number;
        tickWidth?: number;
        dynamicWidth: number;
        dynamicHeight: number;
        xDomain: number[];
        stacked?: boolean;
        timeBucket?: TimeBucket;
        xScale: ScaleTime<number, number, never>;
        colorScale: ColorScale;
        xColorScale: ColorScale;
        leftAxisSettings: YAxisConfig;
        leftAxisKeyGroupIndex: number;
        bottomAxisSettings: XAxisConfig;
        seriesAxisSettings: SeriesAxisConfig;
        firstMeasurementLabel?: string;
        breakdownAxisOrientation?: string;
        margin: { top: number; bottom: number; left: number; right: number };
        offset: { top: number; bottom: number; left: number; right: number };
        axisScale: AnyYScale;
        tickFormat: TickFormatter<unknown>;
        tickValues?: number[];
      }
  ) => {
    const {
      id,
      data,
      keys,
      xKey,
      xScale,
      xDomain,
      bottomAxisSettings,
      yKey,
      leftAxisKeyGroupIndex,
      seriesKey,
      seriesAxisSettings,
      stacked,
      width,
      height,
      margin,
      offset,
      yMax,
      dynamicHeight,
      settingsModel,
      firstMeasurementLabel,
      dynamicWidth,
      tickWidth,
      showPlaceholder,
      loadedBreakdown,
      includeThumbnail,
      colorScale,
      xColorScale,
      timeBucket,
      breakdownAxisOrientation,
      openMedia,
      openData,
      series,
      scales,
      ancestors,
      axisScale,
      tickFormat,
      tickValues
    } = props;

    const leftAxisSettings = settingsModel.modelValue[AxisAssignment.Y][leftAxisKeyGroupIndex];

    const { disableToolTip } = useContext(ChartContext);

    const focusedAxes = useVisualizationFocusedAxesState();

    const focusedSeriesAxisKey = focusedAxes.focusedSeriesAxisKey;
    const setFocusedSeriesAxisKey = useCallback(
      (focusedKey: any) => {
        focusedAxes.setAxisFocusedKey(AxisAssignment.SERIES, focusedKey);
      },
      [focusedAxes.setAxisFocusedKey]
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
      scales,
      width,
      height,
      focusedKey: focusedSeriesAxisKey,
      setFocusedKey: setFocusedSeriesAxisKey
    });

    return (
      <div className={'flex w-full h-full overflow-hidden'}>
        <ChartYAxis
          type={leftAxisKeyGroupIndex}
          top={margin.top}
          left={margin.left}
          width={margin.left}
          offset={offset}
          height={height}
          parentWidth={width}
          axisKeys={[yKey]}
          scale={leftAxisSettings.keys?.length ? axisScale : null}
          settingsModel={settingsModel}
          tickFormat={tickFormat}
          tickValues={tickValues}
          columnColorScale={xColorScale}
          rowColorScale={colorScale}
          showPlaceholder={showPlaceholder}
        />

        <div
          className={'overflow-x-auto overflow-y-hidden relative z-30'}
          style={{
            marginTop: `${margin.top - offset.top}px`,
            marginLeft: `-${offset.left}px`,
            marginRight: `-${offset.right}px`
          }}
        >
          <div
            key={id}
            ref={showPlaceholder ? undefined : containerRef}
            className={classNames(
              'overflow-hidden relative z-10',
              tooltipData ? 'cursor-pointer' : ''
            )}
            style={{
              marginBottom: `-${offset.bottom}px`
            }}
          >
            <ChartAxisGuidelines
              left={0}
              top={0}
              width={dynamicWidth}
              height={yMax}
              rowsWidth={dynamicWidth - offset.left - offset.right}
              rowsLeft={offset.left}
              offset={offset}
              yLeftScale={leftAxisSettings.guidelines ? axisScale : undefined}
              xBottomScale={bottomAxisSettings.guidelines ? xScale : undefined}
              xBottomNumTicks={xDomain}
            />

            <LineChartBody
              id={id}
              width={dynamicWidth}
              height={yMax}
              offset={offset}
              stacked={stacked}
              xKey={xKey}
              yKey={yKey}
              seriesKey={seriesKey}
              focusedKey={focusedSeriesAxisKey}
              colorScale={colorScale}
              tooltipData={tooltipData}
              series={series}
              ancestors={ancestors}
              scales={scales}
              onPointerMove={disableToolTip || showPlaceholder ? undefined : handleMouseOver}
              onPointerLeave={handleMouseLeave}
              onClick={tooltipData ? () => openData?.(tooltipData) : undefined}
            />
          </div>

          <LineChartXBottomAxis
            top={0}
            left={0}
            width={dynamicWidth}
            height={margin.bottom}
            xScale={xScale}
            xDomain={xDomain}
            showPlaceholder={showPlaceholder}
            tickWidth={tickWidth}
          />

          {breakdownAxisOrientation === 'horizontal' ? (
            <LineChartSeriesHorizontalAxis
              data={data}
              keys={keys}
              margin={margin}
              width={dynamicWidth}
              breakdown={loadedBreakdown}
              showPlaceholder={showPlaceholder}
              colorScale={colorScale}
              focusedKey={focusedSeriesAxisKey}
              setFocusedKey={setFocusedSeriesAxisKey}
              includeThumbnail={includeThumbnail}
              openMedia={openMedia}
              openData={openData}
            />
          ) : null}
        </div>

        {breakdownAxisOrientation === 'vertical' ? (
          <LineChartSeriesVerticalAxis
            data={data}
            keys={keys}
            margin={margin}
            top={margin.top}
            left={0}
            width={margin.right}
            height={dynamicHeight - 5}
            showPlaceholder={showPlaceholder}
            colorScale={colorScale}
            focusedKey={focusedSeriesAxisKey}
            setFocusedKey={setFocusedSeriesAxisKey}
            breakdown={loadedBreakdown}
            includeThumbnail={includeThumbnail && seriesAxisSettings.thumbnails}
            openMedia={openMedia}
            openData={openData}
          />
        ) : null}

        {showPlaceholder ? null : (
          <LineChartTooltip
            tooltipOpen={tooltipOpen}
            tooltipData={tooltipData}
            tooltipLeft={tooltipLeft}
            tooltipTop={tooltipTop}
            timeBucket={timeBucket}
            breakdown={loadedBreakdown}
            xKey={xKey}
            yKey={yKey}
            xScale={xScale}
            series={series}
            label={firstMeasurementLabel}
            colorScale={colorScale}
            xColorScale={xColorScale}
            includeThumbnail={includeThumbnail}
          />
        )}
      </div>
    );
  }
);
