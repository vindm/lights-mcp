import { ScaleBand } from 'd3-scale';
import React, { useCallback, useContext, useDeferredValue, useMemo } from 'react';
import { BarChartBody } from '#/src/components/visualizations/BarChart/BarChartBody';
import { getKeysBySide } from '#/src/components/visualizations/BarChart/utils';
import { ChartAxisGuidelines } from '#/src/components/visualizations/Chart/ChartAxisGuidelines';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { ChartYAxis } from '#/src/components/visualizations/Chart/ChartYAxis';
import { useAxisScale } from '#/src/components/visualizations/Chart/scale/useAxisScale';
import { AnyYScale, ChartProps } from '#/src/components/visualizations/Chart/types';
import { IVisualizationData } from '#/src/components/visualizations/useVisualizationData';
import { useVisualizationFocusedAxesState } from '#/src/hooks/AdBreakdownModel/useChartSettingsModel';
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
      }
  ) => {
    const {
      id,
      settingsModel,
      showPlaceholder,
      width,
      height,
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
      colorScale,
      xColorScale,
      openData,
      openMedia
    } = props;

    const { adsAccountId } = useContext(ChartContext);
    const { modelFieldsMap } = useModelFields(adsAccountId);

    const yAxesSettings = settingsModel.modelValue[AxisAssignment.Y];
    const xAxisSettings = settingsModel.modelValue[AxisAssignment.X]?.[0];

    const includeThumbnail = initialIncludeThumbnail && Boolean(xAxisSettings?.thumbnails);

    const [leftAxisConfigs, rightAxisConfigs] = useMemo(
      () => getKeysBySide(yAxesSettings),
      [yAxesSettings]
    );

    const focusedAxes = useVisualizationFocusedAxesState();

    const focusedSeriesAxisKey = focusedAxes.focusedSeriesAxisKey;
    const focusedXAxisKey = focusedAxes.focusedXAxisKey;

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

    const defFocusedXAxisKey = useDeferredValue(focusedXAxisKey);
    const defLeftAxisKeyGroup = useDeferredValue(leftAxisKeyGroup);
    const defRightAxisKeyGroup = useDeferredValue(rightAxisKeyGroup);

    console.log({
      defLeftAxisKeyGroup
    });

    const {
      scale: leftAxisScale,
      tickValues: leftAxisTickValues,
      tickFormat: leftAxisTickFormat
    } = useAxisScale({
      key: !showPlaceholder && defLeftAxisKeyGroup?.keys?.[0],
      scale: yScale[defLeftAxisKeyGroup?.keys?.[0]],
      scaleType: defLeftAxisKeyGroup?.scale,
      relative: defLeftAxisKeyGroup?.relative
    });

    const {
      scale: rightAxisScale,
      tickValues: rightAxisTickValues,
      tickFormat: rightAxisTickFormat
    } = useAxisScale({
      key: !showPlaceholder && defRightAxisKeyGroup?.keys?.[0],
      scale: yScale[defRightAxisKeyGroup?.keys?.[0]],
      scaleType: defLeftAxisKeyGroup?.scale,
      relative: defLeftAxisKeyGroup?.relative
    });

    return (
      <div
        className={'flex relative z-30 overflow-hidden'}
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
          type={0}
          axisKeys={defLeftAxisKeyGroup.keys}
          focusedXAxisKey={defFocusedXAxisKey}
          columnColorScale={colorScale}
          rowColorScale={xColorScale}
          settingsModel={settingsModel}
          scale={leftAxisScale}
          tickValues={leftAxisTickValues}
          tickFormat={leftAxisTickFormat}
        />
        <div
          className={'overflow-x-auto overflow-y-hidden relative'}
          style={{
            marginLeft: `-${offset.left}px`,
            marginRight: `-${offset.right}px`
          }}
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
            xBottomLeft={xBandwidth / 2}
            xBottomNumTicks={xBottomNumTicks}
          />

          <BarChartBody
            id={id}
            left={offset.left}
            top={margin.top}
            width={xMax}
            height={height - margin.bottom}
            seriesAxisHeight={margin.bottom}
            yAxesSettings={yAxesSettings}
            data={data}
            keys={keys as string[]}
            keyGroups={barKeyGroups}
            xKey={xKey}
            yMax={yMax}
            seriesKey={loadedBreakdown}
            xBandwidth={xBandwidth}
            xScale={xScale}
            seriesScale={xSeriesScale}
            yScale={yScale}
            colorScale={colorScale}
            xColorScale={xColorScale}
            focusedSeriesAxisKey={focusedSeriesAxisKey}
            setFocusedSeriesAxisKey={setFocusedSeriesAxisKey}
            focusedXAxisKey={focusedXAxisKey}
            setFocusedXAxisKey={setFocusedXAxisKey}
            showPlaceholder={showPlaceholder}
            includeThumbnail={includeThumbnail}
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
          height={height}
          parentWidth={width}
          axisKeys={rightAxisKeyGroup.keys}
          focusedXAxisKey={defFocusedXAxisKey}
          columnColorScale={colorScale}
          rowColorScale={xColorScale}
          settingsModel={settingsModel}
          scale={rightAxisScale}
          tickValues={rightAxisTickValues}
          tickFormat={rightAxisTickFormat}
        />
      </div>
    );
  }
);
