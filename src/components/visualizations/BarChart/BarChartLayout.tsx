import { TickFormatter } from '@visx/axis';
import { scaleBand } from '@visx/scale';
import React, { useState } from 'react';
import { BarChartContext } from '#/src/components/visualizations/BarChart/BarChartContext';
import { BarChartHorizontal } from '#/src/components/visualizations/BarChart/BarChartHorizontal';
import { BarChartSeriesAxisBottom } from '#/src/components/visualizations/BarChart/BarChartSeriesAxisBottom';
import { usePlaceholder } from '#/src/components/visualizations/BarChart/usePlaceholder';
import {
  calculateDynamicWidth,
  getFieldLabel
} from '#/src/components/visualizations/BarChart/utils';
import { ChartAxisGuidelines } from '#/src/components/visualizations/Chart/ChartAxisGuidelines';
import { ChartYAxis } from '#/src/components/visualizations/Chart/ChartYAxis';
import { createYScale } from '#/src/components/visualizations/Chart/scale/createYScale';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import { IVisualizationData } from '#/src/components/visualizations/useVisualizationData';
import { visualizationDeclarations } from '#/src/hooks/AdBreakdownModel/visualization/visualizationDeclarations';
import { AdBreakdownChartSettingsModel } from '#/src/types/AdBreakdownChartSettingsModel';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';
import { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';
import { AdsAccount } from '#/src/types/Workspace';

export const BarChartLayout = (
  props: Omit<ChartProps, 'data'> &
    Pick<
      IVisualizationData,
      | 'data'
      | 'selectedRows'
      | 'loadedBreakdown'
      | 'showPlaceholder'
      | 'includeThumbnail'
      | 'xAxisColumns'
      | 'yAxisColumns'
    > & {
      stacked;
      keyGroups;
      settingsModel: AdBreakdownChartSettingsModel;
      adsAccount: AdsAccount;
      colorScale: (key: string, index?: number) => string;
      xColorScale: (key: string, index?: number) => string;
    }
) => {
  const {
    data: loadedData,
    modelFieldsMap,
    settingsModel,
    showPlaceholder,
    stacked,
    keyGroups,
    adsAccount,
    width,
    height,
    countAdId,
    loadedBreakdown,
    includeThumbnail: initialIncludeThumbnail,
    xAxisColumns,
    yAxisColumns,
    selectedRows,
    colorScale,
    xColorScale,
    openData,
    openMedia
  } = props;

  const [focusedKey, setFocusedKey] = useState<string | null>(null);
  const [disableToolTip, setDisableToolTip] = useState(false);

  const xKey = (xAxisColumns?.[0] || loadedBreakdown) as Breakdown;
  const yKeys = yAxisColumns || [];

  const placeholder = usePlaceholder({
    count:
      selectedRows?.length ||
      Math.min(
        countAdId || Infinity,
        visualizationDeclarations[ChartType.BAR].axes[AxisAssignment.Y].limit ?? Infinity
      ),
    breakdown: xKey,
    yAxisColumns
  });

  const data = (showPlaceholder ? placeholder.data : loadedData) as Record<string, any>[];
  const keys = (showPlaceholder ? placeholder.keys : yKeys).filter(
    (key) => !modelFieldsMap || modelFieldsMap.has(key)
  );

  if (!data?.length || !keys.length) {
    return null;
  }

  const leftAxisSettings = settingsModel.modelValue[AxisAssignment.Y][0] || {};
  const rightAxisSettings = settingsModel.modelValue[AxisAssignment.Y][1] || {};
  const bottomAxisSettings = settingsModel.modelValue[AxisAssignment.X][0] || {};

  const firstYLeftAxisKey = leftAxisSettings.keys?.[0];
  const firstYRightAxisKey = rightAxisSettings.keys?.[0];

  const includeThumbnail = initialIncludeThumbnail && Boolean(bottomAxisSettings.thumbnails);

  const margin = {
    top: firstYLeftAxisKey || firstYRightAxisKey ? 54 : 42,
    bottom: includeThumbnail ? 94 : 65,
    left: firstYLeftAxisKey ? 45 : 0,
    right: firstYRightAxisKey ? 45 : 0
  };

  const xMax = calculateDynamicWidth(data?.length, keyGroups.length, width, margin);
  const yMax = height - margin.top - margin.bottom;

  const xScale = scaleBand<string>({
    domain: (data || []).map((d) => (xKey && d[xKey]) || 'None'),
    paddingOuter: 0.1,
    range: [0, xMax]
  });

  const xBandwidth = xScale.bandwidth();

  const xSeriesScale = scaleBand<string>({
    domain: keyGroups.map((group) => group[0]),
    paddingInner: 0.2,
    range: [xBandwidth / 10, xBandwidth - xBandwidth / 10]
  });

  const numTicks = 6;

  const yScale = keys.reduce(
    (acc: any, k: string) => ({
      ...acc,
      [k]: createYScale({
        calcTotal: stacked,
        valueKey: k,
        seriesKey: k,
        data,
        yMax,
        numTicks,
        keyGroups,
        leftAxisKeys: leftAxisSettings.keys,
        leftAxisScaleType: leftAxisSettings.scale,
        rightAxisKeys: rightAxisSettings.keys,
        rightAxisScaleType: rightAxisSettings.scale
      })
    }),
    {}
  );

  const contextValue = {
    data,
    breakdown: xKey as Breakdown,
    xBandwidth,
    xColorScale,
    includeThumbnail,
    setDisableToolTip,
    openData,
    openMedia,
    focusedKey,
    setFocusedKey
  };

  return (
    <BarChartContext.Provider value={contextValue}>
      <div className={'flex w-full overflow-hidden relative z-0'}>
        {firstYLeftAxisKey && yScale[firstYLeftAxisKey] && (
          <ChartYAxis
            top={margin.top}
            left={margin.left}
            width={margin.left}
            height={height}
            type={0}
            axisKeys={leftAxisSettings.keys}
            modelFieldsMap={modelFieldsMap}
            colorScale={colorScale}
            settingsModel={settingsModel}
            scale={yScale[firstYLeftAxisKey]}
            numTicks={numTicks}
            tickFormat={
              ((v) =>
                showPlaceholder
                  ? ''
                  : getFieldLabel(
                      firstYLeftAxisKey,
                      v,
                      modelFieldsMap,
                      adsAccount?.currency
                    )) as TickFormatter<unknown>
            }
          />
        )}

        <div className={'overflow-x-auto overflow-y-hidden'}>
          <div className={'relative'}>
            <ChartAxisGuidelines
              left={0}
              top={margin.top}
              width={xMax}
              height={height - margin.bottom}
              yLeftScale={
                firstYLeftAxisKey && leftAxisSettings.guidelines && yScale[firstYLeftAxisKey]
              }
              yRightScale={
                firstYRightAxisKey && rightAxisSettings.guidelines && yScale[firstYRightAxisKey]
              }
              xBottomScale={bottomAxisSettings.guidelines && xScale}
              xBottomLeft={xBandwidth / 2}
              xBottomNumTicks={data.map((v) => v[xKey]).sort()}
            />

            <BarChartHorizontal
              left={0}
              top={margin.top}
              width={xMax}
              height={height - margin.bottom}
              adsAccountId={adsAccount?.id}
              modelFieldsMap={modelFieldsMap}
              data={data}
              keys={keys}
              keyGroups={keyGroups}
              xKey={xKey}
              yMax={yMax}
              xBandwidth={xBandwidth}
              xScale={xScale}
              seriesScale={xSeriesScale}
              yScale={yScale}
              colorScale={colorScale}
              showPlaceholder={showPlaceholder}
              disableToolTip={showPlaceholder || disableToolTip}
              includeThumbnail={includeThumbnail}
              openData={openData}
              focusedKey={focusedKey}
              setFocusedKey={setFocusedKey}
            />
          </div>

          <BarChartSeriesAxisBottom
            width={xMax}
            height={margin.bottom}
            numTicks={data.length}
            xScale={xScale}
            breakdown={loadedBreakdown}
            includeThumbnail={includeThumbnail}
            focusedKey={focusedKey}
            setFocusedKey={setFocusedKey}
          />
        </div>

        {firstYRightAxisKey && yScale[firstYRightAxisKey] && (
          <ChartYAxis
            top={margin.top}
            left={0}
            width={margin.right}
            height={height}
            type={1}
            axisKeys={rightAxisSettings.keys}
            modelFieldsMap={modelFieldsMap}
            colorScale={colorScale}
            settingsModel={settingsModel}
            scale={yScale[firstYRightAxisKey]}
            numTicks={numTicks}
            tickFormat={
              ((v) =>
                showPlaceholder
                  ? ''
                  : getFieldLabel(
                      firstYRightAxisKey,
                      v,
                      modelFieldsMap,
                      adsAccount?.currency
                    )) as TickFormatter<unknown>
            }
          />
        )}
      </div>
    </BarChartContext.Provider>
  );
};
