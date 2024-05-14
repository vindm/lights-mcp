import { TickFormatter } from '@visx/axis';
import { scaleBand, scaleLinear } from '@visx/scale';
import React from 'react';
import { BarChartBody } from '#/src/components/visualizations/BarChart/BarChartBody';
import { BarChartContext } from '#/src/components/visualizations/BarChart/BarChartContext';
import { usePlaceholder } from '#/src/components/visualizations/BarChart/usePlaceholder';
import {
  BAR_METRICS_LIMIT,
  calculateDynamicWidth,
  calculateSpace,
  getFieldLabel
} from '#/src/components/visualizations/BarChart/utils';
import { ChartAxisY } from '#/src/components/visualizations/ChartAxisY';
import { ChartProps } from '#/src/components/visualizations/types';
import { IVisualizationData } from '#/src/components/visualizations/useVisualizationData';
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
        adsAccount: AdsAccount;
        colorScale: (key: string, index?: number) => string;
        xColorScale: (key: string, index?: number) => string;
      }
  ) => {
    const {
      adsAccount,
      modelFields,
      data: loadedData,
      showPlaceholder,
      width,
      height,
      countAdId,
      loadedBreakdown,
      includeThumbnail,
      xAxisColumns,
      yAxisColumns,
      selectedRows,
      colorScale,
      xColorScale,
      openData,
      openMedia
    } = props;

    const xKey = (xAxisColumns?.[0] || loadedBreakdown) as Breakdown;
    const yKeys = yAxisColumns || [];

    const placeholder = usePlaceholder({
      count: selectedRows?.length || Math.min(countAdId || Infinity, BAR_METRICS_LIMIT),
      breakdown: xKey,
      yAxisColumns
    });

    const data = (showPlaceholder ? placeholder.data : loadedData) as Record<string, any>[];
    const keys = (showPlaceholder ? placeholder.keys : yKeys).filter((key) => {
      return !modelFields || modelFields.some((field) => field.propertyName === key);
    });

    const firstMeasurementName =
      (keys.length <= 2 && modelFields?.find((it) => it.propertyName == keys[0])?.name) || '';
    const secondMeasurementName =
      (keys.length == 2 && modelFields?.find((it) => it.propertyName == keys[1])?.name) || '';

    const margin = {
      top: 54,
      bottom: includeThumbnail ? 110 : 65,
      left: firstMeasurementName ? 45 : 0,
      right: secondMeasurementName ? 45 : 0
    };

    const dynamicWidth = calculateDynamicWidth(data?.length, keys.length, width, margin);

    const xMax = dynamicWidth;
    const yMax = height - margin.top - margin.bottom;

    const xScale = scaleBand<string>({
      domain: (data || []).map((d) => (xKey && d[xKey]) || 'None'),
      padding: 0.15,
      range: [0, xMax]
    });

    const xBandwidth = xScale.bandwidth();

    const space = calculateSpace(xBandwidth, keys.length);

    const seriesScale = scaleBand<string>({
      domain: keys,
      padding: 0.2,
      range: [space, xBandwidth - space]
    });

    const yScale = keys
      .map((k: string) => {
        const values = (data || []).map((d) => d[k] || 0);

        return {
          [k]: scaleLinear<number>({
            domain: [0, values.every((val) => !val) ? 1 : Math.max(...values, 0.001)],
            range: [yMax, 0]
          })
        };
      })
      .reduce((acc: any, cur: any) => ({ ...acc, ...cur }), {});

    const contextValue = {
      data,
      breakdown: xKey as Breakdown,
      xBandwidth,
      xColorScale,
      includeThumbnail,
      openData,
      openMedia
    };

    if (!data?.length) {
      return null;
    }

    return (
      <BarChartContext.Provider value={contextValue}>
        <div className={'flex w-full overflow-hidden'}>
          {firstMeasurementName && (
            <ChartAxisY
              side={'left'}
              label={firstMeasurementName}
              top={margin.top}
              left={margin.left}
              width={margin.left}
              height={height}
              scale={yScale[keys[0]]}
              tickFormat={
                ((v) =>
                  getFieldLabel(
                    keys[0],
                    v,
                    modelFields,
                    adsAccount?.currency
                  )) as TickFormatter<unknown>
              }
            />
          )}

          <BarChartBody
            adsAccount={adsAccount}
            data={data}
            keys={keys}
            xKey={xKey}
            yMax={yMax}
            height={height}
            margin={margin}
            dynamicWidth={dynamicWidth}
            xScale={xScale}
            yScale={yScale}
            seriesScale={seriesScale}
            colorScale={colorScale}
            modelFields={modelFields}
            showPlaceholder={showPlaceholder}
            includeThumbnail={includeThumbnail}
            openData={openData}
          />

          {secondMeasurementName && (
            <ChartAxisY
              side={'right'}
              top={margin.top}
              left={0}
              width={margin.right}
              height={height}
              label={secondMeasurementName}
              scale={yScale[keys[1]]}
              tickFormat={
                ((v) =>
                  getFieldLabel(
                    keys[1],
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
