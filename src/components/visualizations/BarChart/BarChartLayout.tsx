import { TickFormatter } from '@visx/axis';
import { scaleBand } from '@visx/scale';
import React, { useState } from 'react';
import { BarChartContext } from '#/src/components/visualizations/BarChart/BarChartContext';
import { BarChartHorizontal } from '#/src/components/visualizations/BarChart/BarChartHorizontal';
import { BarChartSeriesAxisBottom } from '#/src/components/visualizations/BarChart/BarChartSeriesAxisBottom';
import { usePlaceholder } from '#/src/components/visualizations/BarChart/usePlaceholder';
import {
  BAR_COLUMNS_LIMIT,
  calculateDynamicWidth,
  getFieldLabel
} from '#/src/components/visualizations/BarChart/utils';
import { ChartAxisGuidelines } from '#/src/components/visualizations/Chart/ChartAxisGuidelines';
import { ChartYAxis } from '#/src/components/visualizations/Chart/ChartYAxis';
import { createYScale } from '#/src/components/visualizations/Chart/scale/createYScale';
import { ChartProps } from '#/src/components/visualizations/Chart/types';
import { IVisualizationData } from '#/src/components/visualizations/useVisualizationData';
import {
  AdBreakdownChartSettingsModel,
  AxisType,
  XAxisType,
  YAxisType
} from '#/src/types/AdBreakdownChartSettingsModel';
import { Breakdown } from '#/src/types/Breakdown';
import { AdsAccount } from '#/src/types/Workspace';

export const BarChartLayout = React.memo(
  (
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
      modelFields,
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

    const [disableToolTip, setDisableToolTip] = useState(false);

    const xKey = (xAxisColumns?.[0] || loadedBreakdown) as Breakdown;
    const yKeys = yAxisColumns || [];

    const placeholder = usePlaceholder({
      count: selectedRows?.length || Math.min(countAdId || Infinity, BAR_COLUMNS_LIMIT),
      breakdown: xKey,
      yAxisColumns
    });

    const data = (showPlaceholder ? placeholder.data : loadedData) as Record<string, any>[];
    const keys = (showPlaceholder ? placeholder.keys : yKeys).filter((key) => {
      return !modelFields || modelFields.some((field) => field.propertyName === key);
    });

    if (!data?.length || !keys.length) {
      return null;
    }

    const topAxisSettings = settingsModel.modelValue[AxisType.X][XAxisType.TOP] || {};
    const leftAxisSettings = settingsModel.modelValue[AxisType.Y][YAxisType.LEFT] || {};
    const rightAxisSettings = settingsModel.modelValue[AxisType.Y][YAxisType.RIGHT] || {};

    const firstYLeftAxisKey = leftAxisSettings.keys?.[0];
    const firstYRightAxisKey = rightAxisSettings.keys?.[0];

    const includeThumbnail = initialIncludeThumbnail && Boolean(topAxisSettings.thumbnails);

    const margin = {
      top: firstYLeftAxisKey || firstYRightAxisKey ? 54 : 42,
      bottom: includeThumbnail ? 110 : 65,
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
      openMedia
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
              type={YAxisType.LEFT}
              axisKeys={leftAxisSettings.keys}
              modelFields={modelFields}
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
                        modelFields,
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
                height={height}
                yLeftScale={
                  firstYLeftAxisKey && leftAxisSettings.guidelines && yScale[firstYLeftAxisKey]
                }
                yRightScale={
                  firstYRightAxisKey && rightAxisSettings.guidelines && yScale[firstYRightAxisKey]
                }
                xBottomScale={topAxisSettings.guidelines && xScale}
              />
              <BarChartHorizontal
                left={0}
                top={margin.top}
                width={xMax}
                height={height - margin.bottom}
                modelFields={modelFields}
                adsAccountId={adsAccount?.id}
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
              />
            </div>

            <BarChartSeriesAxisBottom
              width={xMax}
              height={margin.bottom}
              numTicks={data.length}
              xScale={xScale}
            />
          </div>

          {firstYRightAxisKey && yScale[firstYRightAxisKey] && (
            <ChartYAxis
              top={margin.top}
              left={0}
              width={margin.right}
              height={height}
              type={YAxisType.RIGHT}
              axisKeys={rightAxisSettings.keys}
              modelFields={modelFields}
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
                        modelFields,
                        adsAccount?.currency
                      )) as TickFormatter<unknown>
              }
            />
          )}
        </div>
      </BarChartContext.Provider>
    );
  }
);
