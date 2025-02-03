import { ScaleBand } from 'd3-scale';
import React, { useCallback, useContext, useDeferredValue, useMemo } from 'react';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { BarChartBody } from '#/src/components/visualizations/BarChart/BarChartBody';
import { BarChartTooltip } from '#/src/components/visualizations/BarChart/BarChartTooltip';
import { useBarGroups } from '#/src/components/visualizations/BarChart/series/useBarGroups';
import { useBarsTooltip } from '#/src/components/visualizations/BarChart/useBarsTooltip';
import { getKeysBySide } from '#/src/components/visualizations/BarChart/utils';
import { ChartAxisGuidelines } from '#/src/components/visualizations/Chart/ChartAxisGuidelines';
import { ChartAxisHeader } from '#/src/components/visualizations/Chart/ChartAxisHeader';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { ChartYAxis } from '#/src/components/visualizations/Chart/ChartYAxis';
import { useAxisScale } from '#/src/components/visualizations/Chart/scale/useAxisScale';
import { AnyYScale, ChartProps, OffsetConfig } from '#/src/components/visualizations/Chart/types';
import { IVisualizationData } from '#/src/components/visualizations/useVisualizationData/useVisualizationData';
import { useVisualizationFocusedAxesState } from '#/src/hooks/AdBreakdownModel/visualization/useVisualizationFocusedAxesState';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';

const headerHeight = 46;
const yAxisOffset = 6;

export const BarChartContent = React.memo(
  (
    props: Pick<ChartProps, 'width' | 'height' | 'openMedia' | 'openData'> &
      Pick<
        IVisualizationData,
        'loadedBreakdown' | 'showPlaceholder' | 'includeThumbnail' | 'settingsModel'
      > & {
        stacked?: boolean;
        data: AdBreakdownResult['result'];
        keys?: string[];
        barKeyGroups: string[][];
        yMax: number;
        xMax: number;
        yScale: Record<string, AnyYScale>;
        xKey: string;
        xScale: ScaleBand<any>;
        xSeriesScale: ScaleBand<any>;
        xBandwidth: number;
        xBottomNumTicks: any[];
        offset: OffsetConfig;
        margin: OffsetConfig;
        colorScale: (key: string, index?: number) => string;
        xColorScale: (key: string, index?: number) => string;
        xAxisOrientation: 'vertical' | 'horizontal';
      }
  ) => {
    const {
      settingsModel,
      showPlaceholder,
      width,
      height,
      stacked,
      loadedBreakdown,
      includeThumbnail: initialIncludeThumbnail,
      barKeyGroups,
      xBandwidth,
      xMax,
      yMax,
      xScale,
      yScale,
      offset,
      margin,
      xKey,
      data,
      keys,
      xSeriesScale,
      xBottomNumTicks,
      xAxisOrientation,
      colorScale,
      xColorScale,
      openData,
      openMedia,
      onExclude
    } = props;

    const { disableScales, disableToolTip, adsAccountIds } = useContext(ChartContext);
    const { modelFieldsMap } = useModelFieldsByAdsAccountIds(adsAccountIds);

    const breakdownField = loadedBreakdown ? modelFieldsMap?.get(loadedBreakdown) : undefined;
    const shouldIncludeThumbnail = breakdownField?.includeThumbnail;

    const yAxesSettings = settingsModel.modelValue[AxisAssignment.Y];
    const xAxisSettings = settingsModel.modelValue[AxisAssignment.X]?.[0];

    const includeThumbnail = initialIncludeThumbnail && Boolean(xAxisSettings?.thumbnails);

    const barGroups = useBarGroups({
      data: data,
      keys,
      keyGroups: barKeyGroups,
      relative: stacked && yAxesSettings[0]?.relative,
      height: yMax,
      xKey,
      x0Scale: xScale,
      x1Scale: xSeriesScale,
      colorScale,
      yScale
    });

    const [leftAxisConfigs, rightAxisConfigs] = useMemo(
      () => getKeysBySide(yAxesSettings),
      [yAxesSettings]
    );

    const focusedAxes = useVisualizationFocusedAxesState();

    const focusedSeriesAxisKey = useDeferredValue(focusedAxes.focusedSeriesAxisKey);
    const focusedXAxisKey = useDeferredValue(focusedAxes.focusedXAxisKey);

    const focusedLeftAxisKeyGroup =
      focusedXAxisKey &&
      leftAxisConfigs.find((group) => group.keys?.includes(focusedXAxisKey?.replace('-prev', '')));

    const focusedRightAxisKeyGroup =
      focusedXAxisKey &&
      rightAxisConfigs.find((group) => group.keys?.includes(focusedXAxisKey?.replace('-prev', '')));

    const leftAxisKeyGroup = focusedLeftAxisKeyGroup || leftAxisConfigs[0];
    const rightAxisKeyGroup = focusedRightAxisKeyGroup || rightAxisConfigs[0];

    const setFocusedSeriesAxisKey = useCallback(
      (focusedKey: string) => {
        focusedAxes.setAxisFocusedKey(AxisAssignment.SERIES, focusedKey);
      },
      [focusedAxes.setAxisFocusedKey]
    );

    const setFocusedXAxisKey = useCallback(
      (focusedKey: string) => {
        focusedAxes.setAxisFocusedKey(AxisAssignment.X, focusedKey);
      },
      [focusedAxes.setAxisFocusedKey]
    );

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

    const {
      scale: leftAxisScale,
      tickValues: leftAxisTickValues,
      tickFormat: leftAxisTickFormat
    } = useAxisScale({
      key: !showPlaceholder && leftAxisKeyGroup?.keys?.[0]?.replace('-prev', ''),
      scale: yScale[leftAxisKeyGroup?.keys?.[0].replace('-prev', '')],
      scaleType: leftAxisKeyGroup?.scale,
      relative: stacked && leftAxisKeyGroup?.relative,
      height
    });

    const {
      scale: rightAxisScale,
      tickValues: rightAxisTickValues,
      tickFormat: rightAxisTickFormat
    } = useAxisScale({
      key: !showPlaceholder && rightAxisKeyGroup?.keys?.[0]?.replace('-prev', ''),
      scale: yScale?.[rightAxisKeyGroup?.keys?.[0]?.replace('-prev', '')],
      scaleType: leftAxisKeyGroup?.scale,
      relative: stacked && leftAxisKeyGroup?.relative,
      height
    });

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
      <div
        className={'chart-content flex flex-col z-30 overflow-hidden'}
        data-testid={stacked ? 'chart-stacked-bar-chart' : 'chart-bar-chart'}
      >
        <div
          style={{ height: `${headerHeight}px` }}
          className={'flex items-center gap-2 px-2 pb-1 justify-between'}
        >
          {disableScales ? null : (
            <ChartAxisHeader
              type={0}
              axisKeys={leftAxisKeyGroup?.keys}
              columnColorScale={colorScale}
              rowColorScale={xColorScale}
              settingsModel={settingsModel}
              width={width}
              focusedXAxisKey={focusedXAxisKey?.replace('-prev', '')}
              showPlaceholder={showPlaceholder}
              isStatic={!openData}
            />
          )}
          {disableScales ? null : (
            <ChartAxisHeader
              type={1}
              axisKeys={rightAxisKeyGroup?.keys}
              columnColorScale={colorScale}
              rowColorScale={xColorScale}
              settingsModel={settingsModel}
              width={width}
              focusedXAxisKey={focusedXAxisKey?.replace('-prev', '')}
              showPlaceholder={showPlaceholder}
              isStatic={!openData}
            />
          )}
        </div>
        <div
          className={'flex relative'}
          style={{
            paddingLeft: `${margin.left}px`,
            paddingRight: `${margin.right}px`
          }}
        >
          {disableScales ? null : (
            <ChartYAxis
              className={`absolute left-0 -mt-[${yAxisOffset}px]`}
              top={yAxisOffset - offset.top}
              type={0}
              left={margin.left}
              width={margin.left}
              height={height - margin.top + yAxisOffset * 2}
              bottom={margin.bottom}
              cover={xAxisOrientation !== 'vertical'}
              axisKeys={leftAxisKeyGroup?.keys}
              focusedXAxisKey={focusedXAxisKey?.replace('-prev', '')}
              scale={leftAxisScale}
              tickValues={leftAxisTickValues}
              tickFormat={leftAxisTickFormat}
              isStatic={!openData}
            />
          )}
          <div
            ref={containerRef}
            className={
              disableScales
                ? 'overflow-hidden'
                : 'overflow-x-auto overflow-y-hidden relative touch-auto scrollbar'
            }
            style={{
              height: height - margin.top + offset.top + offset.bottom,
              marginTop: `-${offset.top}px`,
              marginLeft: `-${offset.left}px`,
              marginRight: `-${offset.right}px`,
              marginBottom: `-${offset.bottom}px`
            }}
            onPointerMove={
              showPlaceholder || disableToolTip || disableScales ? undefined : handleBarsPointerMove
            }
            onPointerOut={handlePointerLeave}
            onClick={
              showPlaceholder || disableToolTip || disableScales || !openData
                ? undefined
                : handlePointerClick
            }
          >
            {disableScales ? null : (
              <ChartAxisGuidelines
                left={offset.left}
                offset={offset}
                width={xMax}
                height={yMax}
                yLeftScaleOpacity={!focusedXAxisKey || focusedLeftAxisKeyGroup ? 1 : 0}
                yLeftScale={leftAxisConfigs[0]?.guidelines ? leftAxisScale : undefined}
                yLeftScaleTicks={leftAxisTickValues}
                yRightScaleOpacity={!focusedXAxisKey || focusedRightAxisKeyGroup ? 1 : 0}
                yRightScale={rightAxisConfigs[0]?.guidelines ? rightAxisScale : undefined}
                yRightScaleTicks={rightAxisTickValues}
                xBottomScale={xAxisSettings?.guidelines ? xScale : undefined}
                xBottomLeft={offset.left - xBandwidth / 2}
                xBottomNumTicks={xBottomNumTicks}
              />
            )}

            <BarChartBody
              left={offset.left}
              top={0}
              width={xMax}
              height={yMax}
              seriesAxisHeight={margin.bottom}
              data={data}
              yMax={yMax}
              xBandwidth={xBandwidth}
              xScale={xScale}
              xColorScale={xColorScale}
              focusedSeriesAxisKey={focusedAxes.focusedSeriesAxisKey}
              setFocusedSeriesAxisKey={setFocusedSeriesAxisKey}
              focusedXAxisKey={focusedXAxisKey}
              showPlaceholder={showPlaceholder}
              includeThumbnail={includeThumbnail}
              breakdownField={breakdownField}
              barGroups={barGroups}
              openData={openData}
              openMedia={openMedia}
              onExclude={onExclude}
              xKey={xKey}
            />
          </div>
          {disableScales ? null : (
            <ChartYAxis
              className={`absolute right-0 -mt-[${yAxisOffset}px]`}
              top={yAxisOffset - offset.top}
              type={1}
              bottom={margin.bottom}
              width={margin.right}
              cover
              height={height - margin.top + yAxisOffset * 2}
              axisKeys={rightAxisKeyGroup?.keys}
              focusedXAxisKey={focusedXAxisKey?.replace('-prev', '')}
              scale={rightAxisScale}
              tickValues={rightAxisTickValues}
              tickFormat={rightAxisTickFormat}
              isStatic={!openData}
            />
          )}
          {disableScales || showPlaceholder ? null : (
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
              focusedKey={focusedXAxisKey?.replace('-prev', '')}
              focusedSeriesAxisKey={focusedSeriesAxisKey}
            />
          )}
        </div>
      </div>
    );
  }
);
