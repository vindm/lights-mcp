import { TickFormatter } from '@visx/axis';
import { ScaleTime } from 'd3-scale';
import React, { forwardRef, useCallback, useContext } from 'react';
import {
  SeriesAxisConfig,
  XAxisConfig,
  YAxisConfig
} from '#/packages/model/types/AdBreakdownChartSettingsModel';
import {
  AdBreakdownSpecsPeriod,
  AxisAssignment,
  TimeBucket
} from '#/packages/model/types/AdBreakdownModel';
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

export const LineChartContent = forwardRef(
  (
    props: Pick<
      ChartProps,
      'id' | 'width' | 'height' | 'openMedia' | 'openData' | 'onExclude' | 'onExcludeOthers'
    > &
      Pick<
        IVisualizationData,
        | 'data'
        | 'keys'
        | 'showPlaceholder'
        | 'includeThumbnail'
        | 'seriesAxisColumns'
        | 'settingsModel'
      > &
      SeriesConfig<number> & {
        xKey?: string;
        yKeys?: string;
        seriesKeys?: string[];
        yMax: number;
        tickWidth?: number;
        dynamicWidth: number;
        dynamicHeight: number;
        xDomain: number[];
        stacked?: boolean;
        gradient?: boolean;
        positive?: boolean;
        timeBucket?: TimeBucket;
        xScale: ScaleTime<number, number, never>;
        colorScale: ColorScale;
        xColorScale: ColorScale;
        leftAxisSettings: YAxisConfig;
        rightAxisSettings?: YAxisConfig;
        leftAxisKeyGroupIndex: number;
        rightAxisKeyGroupIndex: number;
        bottomAxisSettings: XAxisConfig;
        seriesAxisSettings: SeriesAxisConfig;
        firstMeasurementLabel?: string;
        breakdownAxisOrientation?: string;
        margin: OffsetConfig;
        offset: OffsetConfig;
        axisScale: AnyYScale;
        tickFormat: TickFormatter<unknown>;
        tickValues?: number[];
        rightAxisScale?: AnyYScale;
        rightAxisTickFormat?: TickFormatter<unknown>;
        rightAxisTickValues?: number[];
        sidebarWidth: number | null;
        isSidebarResizing: boolean;
        onSidebarHandlerMouseDown(e: React.SyntheticEvent): void;
        datePeriod: AdBreakdownSpecsPeriod | null;
        countByBreakdown?: Map<string, number>;
        multipleLineMetricsMode?: boolean;
        currency;
        adsAccountIds;
        disableToolTip;
        disableScales;
        breakdowns;
        focusedSeriesAxisKey;
        setFocusedAxisKey;
        setDisableToolTip;
        leftAxisConfigs;
        rightAxisConfigs;
        withRightYAxis;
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
      yKeys,
      leftAxisKeyGroupIndex,
      rightAxisKeyGroupIndex,
      seriesKeys,
      seriesAxisSettings,
      stacked,
      gradient,
      positive,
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
      includeThumbnail,
      colorScale,
      xColorScale,
      timeBucket,
      countByBreakdown,
      multipleLineMetricsMode,
      breakdownAxisOrientation,
      openMedia,
      openData,
      onExclude,
      onExcludeOthers,
      series,
      scales,
      ancestors,
      axisScale,
      tickFormat,
      tickValues,
      rightAxisScale,
      rightAxisTickFormat,
      rightAxisTickValues,
      sidebarWidth,
      isSidebarResizing,
      onSidebarHandlerMouseDown,
      focusedSeriesAxisKey,
      setFocusedAxisKey,
      leftAxisConfigs,
      rightAxisConfigs,
      withRightYAxis
    } = props;

    const {
      dateRange,
      compareDateRange,
      currency,
      adsAccountIds,
      disableToolTip,
      disableScales,
      disableGuidelines,
      breakdowns,
      setDisableToolTip
    } = useContext(ChartContext);

    const leftAxisSettings = settingsModel.modelValue[AxisAssignment.Y][leftAxisKeyGroupIndex];
    // const rightAxisSettings = rightAxisSettingsProp || settingsModel.modelValue[AxisAssignment.Y][rightAxisKeyGroupIndex];

    const setFocusedSeriesAxisKey = useCallback(
      (focusedKey: string | null) => setFocusedAxisKey?.(AxisAssignment.SERIES, focusedKey),
      [setFocusedAxisKey]
    );

    const focusedLeftAxisKeyGroup =
      focusedSeriesAxisKey &&
      leftAxisConfigs.find((group) => group?.keys?.includes(focusedSeriesAxisKey?.split(' - ')[0]));

    const focusedRightAxisKeyGroup =
      focusedSeriesAxisKey &&
      rightAxisConfigs.find((group) =>
        group?.keys?.includes(focusedSeriesAxisKey?.split(' - ')[0])
      );

    const leftAxisKeyGroup = focusedLeftAxisKeyGroup || leftAxisConfigs[0];
    const rightAxisKeyGroup = focusedRightAxisKeyGroup || rightAxisConfigs[0];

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
            {disableScales || disableGuidelines ? null : (
              <ChartAxisHeader
                type={0}
                axisKeys={multipleLineMetricsMode ? yKeys?.[0] : leftAxisKeyGroup?.keys}
                columnColorScale={multipleLineMetricsMode ? xColorScale : colorScale}
                rowColorScale={xColorScale}
                settingsModel={settingsModel}
                width={width}
                focusedXAxisKey={focusedSeriesAxisKey?.replace('-prev', '')}
                showPlaceholder={showPlaceholder}
                isStatic={!openData}
                setDisableToolTip={setDisableToolTip}
                adsAccountIds={adsAccountIds}
              />
            )}
            {disableScales || disableGuidelines || !withRightYAxis ? null : (
              <ChartAxisHeader
                type={1}
                axisKeys={rightAxisKeyGroup?.keys}
                columnColorScale={colorScale}
                rowColorScale={xColorScale}
                settingsModel={settingsModel}
                width={width}
                focusedXAxisKey={focusedSeriesAxisKey?.replace('-prev', '')}
                showPlaceholder={showPlaceholder}
                isStatic={!openData}
                setDisableToolTip={setDisableToolTip}
                adsAccountIds={adsAccountIds}
              />
            )}
          </div>
          <div className={'relative flex w-full h-full items-start'}>
            {disableScales || disableGuidelines ? null : (
              <ChartYAxis
                className={'absolute left-0 -mt-[6px]'}
                type={leftAxisKeyGroupIndex}
                top={6}
                left={margin.left}
                width={margin.left}
                offset={offset}
                height={dynamicHeight - margin.top + 5}
                parentWidth={width}
                focusedXAxisKey={focusedSeriesAxisKey ? yKeys?.[0] : undefined}
                scale={leftAxisConfigs[0]?.keys?.length ? axisScale : null}
                settingsModel={settingsModel}
                tickFormat={tickFormat}
                tickValues={tickValues}
                columnColorScale={xColorScale}
                rowColorScale={colorScale}
                showPlaceholder={showPlaceholder}
                type={0}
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
                  {disableScales || disableGuidelines ? null : (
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
                    gradient={gradient}
                    positive={positive}
                    xKey={xKey}
                    yKeys={yKeys}
                    xBandwidth={dynamicWidth / xDomain.length}
                    seriesKeys={seriesKeys}
                    focusedKey={focusedSeriesAxisKey}
                    colorScale={colorScale}
                    tooltipData={tooltipData}
                    series={series}
                    ancestors={ancestors}
                    scales={scales}
                    adsAccountIds={adsAccountIds}
                    currency={currency}
                    disableScales={disableScales}
                    onPointerOver={disableToolTip || showPlaceholder ? undefined : handleMouseOver}
                    onPointerMove={disableToolTip || showPlaceholder ? undefined : handleMouseMove}
                    onPointerLeave={handleMouseLeave}
                    onClick={tooltipData && openData ? () => openData?.(tooltipData) : undefined}
                  />
                </div>

                {disableScales || disableGuidelines ? null : (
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

              {!disableScales && !disableGuidelines && breakdownAxisOrientation === 'horizontal' ? (
                <LineChartSeriesHorizontalAxis
                  data={data}
                  keys={keys}
                  margin={margin}
                  width={dynamicWidth}
                  showPlaceholder={showPlaceholder}
                  colorScale={colorScale}
                  focusedKey={focusedSeriesAxisKey}
                  setFocusedKey={setFocusedSeriesAxisKey}
                  includeThumbnail={Boolean(includeThumbnail && seriesAxisSettings.thumbnails)}
                  countByBreakdown={countByBreakdown}
                  openMedia={openMedia}
                  openData={openData}
                  onExclude={onExclude}
                  breakdowns={breakdowns}
                  disableToolTip={disableToolTip}
                  id={id}
                  adsAccountIds={adsAccountIds}
                />
              ) : null}
            </div>

            {disableScales || disableGuidelines || !withRightYAxis ? null : (
              <ChartYAxis
                className={'absolute right-0 -mt-[6px]'}
                type={rightAxisKeyGroupIndex}
                top={6}
                type={1}
                width={45}
                offset={offset}
                height={dynamicHeight - margin.top + 5}
                parentWidth={width}
                focusedXAxisKey={focusedSeriesAxisKey ? yKeys?.[0] : undefined}
                scale={rightAxisConfigs[0]?.keys?.length ? rightAxisScale : null}
                settingsModel={settingsModel}
                tickFormat={rightAxisTickFormat}
                tickValues={rightAxisTickValues}
                columnColorScale={xColorScale}
                rowColorScale={colorScale}
                showPlaceholder={showPlaceholder}
              />
            )}

            {disableScales || showPlaceholder ? null : (
              <LineChartTooltip
                tooltipOpen={tooltipOpen}
                tooltipData={tooltipData}
                tooltipLeft={tooltipLeft}
                tooltipTop={tooltipTop}
                timeBucket={timeBucket}
                breakdowns={breakdowns}
                xKey={xKey}
                yKeys={yKeys}
                xScale={xScale}
                series={series}
                label={firstMeasurementLabel}
                colorScale={colorScale}
                xColorScale={xColorScale}
                includeThumbnail={includeThumbnail}
                datePeriod={dateRange?.period}
                id={id}
                adsAccountIds={adsAccountIds}
                currency={currency}
                dateRange={dateRange}
                compareDateRange={compareDateRange}
                focusedKey={focusedSeriesAxisKey}
              />
            )}
          </div>
        </div>

        {!disableScales && !disableGuidelines && breakdownAxisOrientation === 'vertical' ? (
          <LineChartSeriesVerticalAxis
            ref={sidebarRef}
            adsAccountIds={adsAccountIds}
            disableToolTip={disableToolTip}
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
            countByBreakdown={countByBreakdown}
            includeThumbnail={Boolean(includeThumbnail && seriesAxisSettings.thumbnails)}
            isResizing={isSidebarResizing}
            openMedia={openMedia}
            openData={openData}
            onExclude={onExclude}
            onExcludeOthers={onExcludeOthers}
            onHandlerMouseDown={onSidebarHandlerMouseDown}
            id={id}
          />
        ) : null}
      </div>
    );
  }
);
