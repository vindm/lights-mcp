import { ScaleBand } from 'd3-scale';
import React, { useCallback, useContext, useDeferredValue, useMemo } from 'react';
import { BarChartBody } from '#/src/components/visualizations/BarChart/BarChartBody';
import { BarChartTooltip } from '#/src/components/visualizations/BarChart/BarChartTooltip';
import { useBarGroups } from '#/src/components/visualizations/BarChart/series/useBarGroups';
import { useBarsTooltip } from '#/src/components/visualizations/BarChart/useBarsTooltip';
import { getKeysBySide } from '#/src/components/visualizations/BarChart/utils';
import { ChartAxisGuidelines } from '#/src/components/visualizations/Chart/ChartAxisGuidelines';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { ChartYAxis } from '#/src/components/visualizations/Chart/ChartYAxis';
import { useAxisScale } from '#/src/components/visualizations/Chart/scale/useAxisScale';
import { AnyYScale, ChartProps } from '#/src/components/visualizations/Chart/types';
import { IVisualizationData } from '#/src/components/visualizations/useVisualizationData';
import { useVisualizationFocusedAxesState } from '#/src/hooks/AdBreakdownModel/visualization/useVisualizationFocusedAxesState';
import { useModelFields } from '#/src/hooks/useModelFields';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';

export const BarChartContent = React.memo(
  (
    props: Pick<ChartProps, 'id' | 'width' | 'height' | 'openMedia' | 'openData'> &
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
        offset: { left: number; right: number };
        margin: { left: number; right: number; top: number; bottom: number };
        scrollBarSize: number;
        colorScale: (key: string, index?: number) => string;
        xColorScale: (key: string, index?: number) => string;
        xAxisOrientation: 'vertical' | 'horizontal';
      }
  ) => {
    const {
      id,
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
      openMedia
    } = props;

    const { disableToolTip, adsAccountId } = useContext(ChartContext);
    const { modelFieldsMap } = useModelFields(adsAccountId);

    const breakdownField = loadedBreakdown ? modelFieldsMap?.get(loadedBreakdown) : undefined;
    const shouldIncludeThumbnail = breakdownField?.includeThumbnail;

    const yAxesSettings = settingsModel.modelValue[AxisAssignment.Y];
    const xAxisSettings = settingsModel.modelValue[AxisAssignment.X]?.[0];

    const includeThumbnail = initialIncludeThumbnail && Boolean(xAxisSettings?.thumbnails);

    const barGroups = useBarGroups({
      data,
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
      focusedXAxisKey && leftAxisConfigs.find((group) => group.keys?.includes(focusedXAxisKey));

    const focusedRightAxisKeyGroup =
      focusedXAxisKey && rightAxisConfigs.find((group) => group.keys?.includes(focusedXAxisKey));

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
      key: !showPlaceholder && leftAxisKeyGroup?.keys?.[0],
      scale: yScale[leftAxisKeyGroup?.keys?.[0]],
      scaleType: leftAxisKeyGroup?.scale,
      relative: stacked && leftAxisKeyGroup?.relative
    });

    const {
      scale: rightAxisScale,
      tickValues: rightAxisTickValues,
      tickFormat: rightAxisTickFormat
    } = useAxisScale({
      key: !showPlaceholder && rightAxisKeyGroup?.keys?.[0],
      scale: yScale[rightAxisKeyGroup?.keys?.[0]],
      scaleType: leftAxisKeyGroup?.scale,
      relative: stacked && leftAxisKeyGroup?.relative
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
        className={'flex relative z-30 overflow-hidden transition-all'}
        data-testid={stacked ? 'chart-stacked-bar-chart' : 'chart-bar-chart'}
        style={{
          paddingLeft: `${margin.left}px`,
          paddingRight: `${margin.right}px`
        }}
      >
        <ChartYAxis
          className={'absolute left-0'}
          top={margin.top}
          left={margin.left}
          width={margin.left}
          height={height}
          bottom={margin.bottom}
          parentWidth={width}
          cover={xAxisOrientation !== 'vertical'}
          type={0}
          axisKeys={leftAxisKeyGroup?.keys}
          focusedXAxisKey={focusedXAxisKey}
          columnColorScale={colorScale}
          rowColorScale={xColorScale}
          settingsModel={settingsModel}
          scale={leftAxisScale}
          tickValues={leftAxisTickValues}
          tickFormat={leftAxisTickFormat}
        />
        <div
          ref={containerRef}
          className={'overflow-x-auto overflow-y-hidden relative transition-all touch-auto'}
          style={{
            marginLeft: `-${offset.left}px`,
            marginRight: `-${offset.right}px`
          }}
          onPointerMove={showPlaceholder || disableToolTip ? undefined : handleBarsPointerMove}
          onPointerOut={handlePointerLeave}
          onClick={handlePointerClick}
        >
          <ChartAxisGuidelines
            left={offset.left}
            top={margin.top}
            width={xMax}
            height={height - margin.bottom}
            yLeftScaleOpacity={!focusedXAxisKey || focusedLeftAxisKeyGroup ? 1 : 0}
            yLeftScale={leftAxisConfigs[0]?.guidelines ? leftAxisScale : undefined}
            yLeftScaleTicks={leftAxisTickValues}
            yRightScaleOpacity={!focusedXAxisKey || focusedRightAxisKeyGroup ? 1 : 0}
            yRightScale={rightAxisConfigs[0]?.guidelines ? rightAxisScale : undefined}
            yRightScaleTicks={rightAxisTickValues}
            xBottomScale={xAxisSettings?.guidelines ? xScale : undefined}
            xBottomLeft={-xBandwidth / 2}
            xBottomNumTicks={xBottomNumTicks}
          />

          <BarChartBody
            id={id}
            left={offset.left}
            top={margin.top}
            width={xMax}
            height={height - margin.bottom}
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
          />
        </div>
        <ChartYAxis
          className={'absolute right-0'}
          type={1}
          top={margin.top}
          bottom={margin.bottom}
          left={0}
          width={margin.right}
          cover
          height={height}
          parentWidth={width}
          axisKeys={rightAxisKeyGroup?.keys}
          focusedXAxisKey={focusedXAxisKey}
          columnColorScale={colorScale}
          rowColorScale={xColorScale}
          settingsModel={settingsModel}
          scale={rightAxisScale}
          tickValues={rightAxisTickValues}
          tickFormat={rightAxisTickFormat}
        />
        {showPlaceholder ? null : (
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
        )}
      </div>
    );
  }
);
