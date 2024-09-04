import { TickFormatter } from '@visx/axis';
import { ScaleTime } from 'd3-scale';
import React, { memo, useCallback, useContext, useDeferredValue } from 'react';
import { ChartAxisGuidelines } from '#/src/components/visualizations/Chart/ChartAxisGuidelines';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { ChartYAxis } from '#/src/components/visualizations/Chart/ChartYAxis';
import { AnyYScale, ChartProps, OffsetConfig } from '#/src/components/visualizations/Chart/types';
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
import { AdBreakdownSpecsPeriod, AxisAssignment, TimeBucket } from '#/src/types/AdBreakdownModel';

export const LineChartContent = memo(
  React.forwardRef(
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
          margin: OffsetConfig;
          offset: OffsetConfig;
          axisScale: AnyYScale;
          tickFormat: TickFormatter<unknown>;
          tickValues?: number[];
          sidebarWidth: number | null;
          isSidebarResizing: boolean;
          onSidebarHandlerMouseDown(e: React.SyntheticEvent): void;
          datePeriod: AdBreakdownSpecsPeriod | null;
        },
      sidebarRef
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
        tickValues,
        sidebarWidth,
        isSidebarResizing,
        onSidebarHandlerMouseDown,
        datePeriod
      } = props;

      const leftAxisSettings = settingsModel.modelValue[AxisAssignment.Y][leftAxisKeyGroupIndex];

      const { disableToolTip } = useContext(ChartContext);

      const focusedAxes = useVisualizationFocusedAxesState();
      const focusedSeriesAxisKey = focusedAxes.focusedSeriesAxisKey;
      const setFocusedSeriesAxisKey = useCallback(
        (focusedKey: string | null) =>
          focusedAxes.setAxisFocusedKey(AxisAssignment.SERIES, focusedKey),
        [focusedAxes.setAxisFocusedKey]
      );

      const {
        containerRef,
        tooltipData,
        tooltipLeft,
        tooltipTop,
        tooltipOpen,
        handleMouseOver,
        handleMouseMove,
        handleMouseLeave
      } = useLineChartTooltip({
        series,
        scales,
        width: width - margin.left - margin.right,
        height: height - margin.top - margin.bottom,
        offset,
        setFocusedKey: setFocusedSeriesAxisKey
      });

      return (
        <div
          className={'flex w-full h-full overflow-hidden items-start'}
          data-testid={stacked ? 'chart-stacked-line-chart' : 'chart-line-chart'}
        >
          <ChartYAxis
            type={leftAxisKeyGroupIndex}
            top={margin.top}
            left={margin.left}
            width={margin.left}
            offset={offset}
            height={height}
            parentWidth={width}
            axisKeys={[yKey]}
            focusedXAxisKey={focusedSeriesAxisKey ? yKey : undefined}
            scale={leftAxisSettings.keys?.length ? axisScale : null}
            settingsModel={settingsModel}
            tickFormat={tickFormat}
            tickValues={tickValues}
            columnColorScale={xColorScale}
            rowColorScale={colorScale}
            showPlaceholder={showPlaceholder}
          />

          <div
            className={'overflow-x-auto overflow-y-hidden relative z-30 flex-1'}
            style={{
              marginTop: `${margin.top - offset.top}px`,
              marginLeft: `-${offset.left}px`,
              marginRight: `-${offset.right}px`
            }}
          >
            <div
              key={id}
              ref={showPlaceholder ? undefined : containerRef}
              className={'overflow-hidden relative z-10 w-fit'}
              style={{
                marginBottom: `-${offset.bottom}px`
              }}
            >
              <ChartAxisGuidelines
                width={dynamicWidth}
                height={yMax}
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
                xBandwidth={dynamicWidth / xDomain.length}
                seriesKey={seriesKey}
                focusedKey={focusedSeriesAxisKey}
                colorScale={colorScale}
                tooltipData={tooltipData}
                series={series}
                ancestors={ancestors}
                scales={scales}
                onPointerOver={disableToolTip || showPlaceholder ? undefined : handleMouseOver}
                onPointerMove={disableToolTip || showPlaceholder ? undefined : handleMouseMove}
                onPointerLeave={handleMouseLeave}
                onClick={tooltipData ? () => openData?.(tooltipData) : undefined}
              />
            </div>

            <LineChartXBottomAxis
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
              ref={sidebarRef}
              data={data}
              keys={keys}
              top={margin.top}
              width={sidebarWidth}
              height={dynamicHeight - 5}
              xScale={dynamicWidth}
              showPlaceholder={showPlaceholder}
              colorScale={colorScale}
              focusedKey={focusedSeriesAxisKey}
              setFocusedKey={setFocusedSeriesAxisKey}
              breakdown={loadedBreakdown}
              includeThumbnail={Boolean(includeThumbnail && seriesAxisSettings.thumbnails)}
              openMedia={openMedia}
              openData={openData}
              isResizing={isSidebarResizing}
              onHandlerMouseDown={onSidebarHandlerMouseDown}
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
              series={series}
              label={firstMeasurementLabel}
              colorScale={colorScale}
              xColorScale={xColorScale}
              includeThumbnail={includeThumbnail}
              datePeriod={datePeriod}
            />
          )}
        </div>
      );
    }
  )
);
