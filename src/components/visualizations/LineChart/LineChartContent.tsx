import { TickFormatter } from '@visx/axis';
import { ScaleTime } from 'd3-scale';
import React, { memo, useCallback, useContext } from 'react';
import { ChartAxisGuidelines } from '#/src/components/visualizations/Chart/ChartAxisGuidelines';
import { ChartAxisHeader } from '#/src/components/visualizations/Chart/ChartAxisHeader';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { ChartYAxis } from '#/src/components/visualizations/Chart/ChartYAxis';
import { AnyYScale, ChartProps, OffsetConfig } from '#/src/components/visualizations/Chart/types';
import { LineChartBody } from '#/src/components/visualizations/LineChart/LineChartBody';
import { LineChartSeriesHorizontalAxis } from '#/src/components/visualizations/LineChart/LineChartSeriesHorizontalAxis';
import { LineChartSeriesVerticalAxis } from '#/src/components/visualizations/LineChart/LineChartSeriesVerticalAxis/LineChartSeriesVerticalAxis';
import { LineChartTooltip } from '#/src/components/visualizations/LineChart/LineChartTooltip';
import { LineChartXBottomAxis } from '#/src/components/visualizations/LineChart/LineChartXBottomAxis';
import { SeriesConfig } from '#/src/components/visualizations/LineChart/types';
import { useLineChartTooltip } from '#/src/components/visualizations/LineChart/useLineChartTooltip';
import { IVisualizationData } from '#/src/components/visualizations/useVisualizationData/useVisualizationData';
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
      props: Pick<ChartProps, 'id' | 'width' | 'height' | 'openMedia' | 'openData' | 'onExclude'> &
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
          countByBreakdown?: Map<string, number>;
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
        countByBreakdown,
        breakdownAxisOrientation,
        openMedia,
        openData,
        onExclude,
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

      const { disableToolTip, disableScales } = useContext(ChartContext);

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
          className={
            'chart__content relative flex w-full h-full items-start justify-between overflow-hidden'
          }
          data-testid={stacked ? 'chart-stacked-line-chart' : 'chart-line-chart'}
        >
          <div className={'flex w-max h-full flex-col overflow-hidden'}>
            <div
              style={{ height: `${margin.top}px` }}
              className={'flex items-center gap-2 justify-between px-2 pb-1 shrink-0'}
            >
              {disableScales ? null : (
                <ChartAxisHeader
                  type={0}
                  axisKeys={[yKey]}
                  colorScale={colorScale}
                  xColorScale={xColorScale}
                  columnColorScale={xColorScale}
                  rowColorScale={colorScale}
                  settingsModel={settingsModel}
                  width={width}
                  focusedXAxisKey={focusedSeriesAxisKey ? yKey : undefined}
                  showPlaceholder={showPlaceholder}
                />
              )}
            </div>
            <div className={'relative flex w-full h-full items-start'}>
              {disableScales ? null : (
                <ChartYAxis
                  className={'absolute left-0 -mt-[6px]'}
                  type={leftAxisKeyGroupIndex}
                  top={6}
                  left={margin.left}
                  width={margin.left}
                  offset={offset}
                  height={dynamicHeight - margin.top + 5}
                  parentWidth={width}
                  axisKeys={[yKey]}
                  focusedXAxisKey={focusedSeriesAxisKey ? yKey : undefined}
                  scale={leftAxisSettings?.keys?.length ? axisScale : null}
                  settingsModel={settingsModel}
                  tickFormat={tickFormat}
                  tickValues={tickValues}
                  columnColorScale={xColorScale}
                  rowColorScale={colorScale}
                  showPlaceholder={showPlaceholder}
                />
              )}

              <div className={'flex flex-col flex-1 w-full'}>
                <div
                  className={'relative z-30 flex-1'}
                  style={{
                    marginTop: `${-offset.top}px`,
                    marginLeft: `${margin.left - offset.left}px`,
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
                    {disableScales ? null : (
                      <ChartAxisGuidelines
                        width={dynamicWidth}
                        height={yMax}
                        offset={offset}
                        left={margin.left}
                        yLeftScale={leftAxisSettings?.guidelines ? axisScale : undefined}
                        xBottomScale={bottomAxisSettings.guidelines ? xScale : undefined}
                        xBottomNumTicks={xDomain}
                      />
                    )}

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
                      onPointerOver={
                        disableToolTip || showPlaceholder ? undefined : handleMouseOver
                      }
                      onPointerMove={
                        disableToolTip || showPlaceholder ? undefined : handleMouseMove
                      }
                      onPointerLeave={handleMouseLeave}
                      onClick={tooltipData && openData ? () => openData?.(tooltipData) : undefined}
                    />
                  </div>

                  {disableScales ? null : (
                    <LineChartXBottomAxis
                      width={dynamicWidth}
                      height={margin.bottom}
                      xScale={xScale}
                      xDomain={xDomain}
                      showPlaceholder={showPlaceholder}
                      tickWidth={tickWidth}
                      timeBucket={timeBucket}
                    />
                  )}
                </div>

                {!disableScales && breakdownAxisOrientation === 'horizontal' ? (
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
                    countByBreakdown={countByBreakdown}
                    openMedia={openMedia}
                    openData={openData}
                    onExclude={onExclude}
                  />
                ) : null}
              </div>

              {disableScales || showPlaceholder ? null : (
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
                  datePeriod={datePeriod}
                />
              )}
            </div>
          </div>

          {!disableScales && breakdownAxisOrientation === 'vertical' ? (
            <LineChartSeriesVerticalAxis
              ref={sidebarRef}
              data={data}
              keys={keys}
              top={margin.top}
              width={sidebarWidth}
              height={dynamicHeight}
              xScale={dynamicWidth}
              showPlaceholder={showPlaceholder}
              colorScale={colorScale}
              focusedKey={focusedSeriesAxisKey}
              setFocusedKey={setFocusedSeriesAxisKey}
              breakdown={loadedBreakdown}
              countByBreakdown={countByBreakdown}
              includeThumbnail={Boolean(includeThumbnail && seriesAxisSettings.thumbnails)}
              isResizing={isSidebarResizing}
              openMedia={openMedia}
              openData={openData}
              onExclude={onExclude}
              onHandlerMouseDown={onSidebarHandlerMouseDown}
            />
          ) : null}
        </div>
      );
    }
  )
);
