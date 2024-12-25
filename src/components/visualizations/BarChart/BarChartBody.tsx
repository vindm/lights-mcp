import { AnyScaleBand } from '@visx/shape/lib/types';
import React, { useContext } from 'react';
import { ModelField } from '#/packages/model-field/types/ModelField';
import { BarChartSeries } from '#/src/components/visualizations/BarChart/BarChartSeries';
import { BarChartSeriesAxisBottom } from '#/src/components/visualizations/BarChart/BarChartSeriesAxisBottom';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { IVisualizationData } from '#/src/components/visualizations/useVisualizationData/useVisualizationData';
import { ColorScale } from '#/src/components/visualizations/utils';

export const BarChartBody: React.FC<
  {
    barGroups?: any;
    breakdownField?: ModelField;
    top?: number;
    left?: number;
    width: number;
    height: number;
    seriesAxisHeight: number;
    yMax: number;
    xBandwidth: number;
    xScale: AnyScaleBand;
    xColorScale: ColorScale;
    openData: ((item: any) => void) | undefined;
    openMedia: ((item: any) => void) | undefined;
    focusedXAxisKey?: string;
    focusedSeriesAxisKey?: string;
    setFocusedSeriesAxisKey(key?: string | null): void;
  } & Pick<IVisualizationData, 'data' | 'showPlaceholder' | 'includeThumbnail'>
> = (props) => {
  const {
    width,
    height,
    seriesAxisHeight,
    left = 0,
    top = 0,
    data,
    focusedXAxisKey,
    focusedSeriesAxisKey,
    setFocusedSeriesAxisKey,
    barGroups,
    breakdownField,
    yMax,
    xBandwidth,
    xScale,
    xColorScale,
    showPlaceholder,
    includeThumbnail,
    openData,
    openMedia,
    onExclude,
    xKey
  } = props;

  const { disableScales } = useContext(ChartContext);

  return (
    <div className={'relative z-10 h-full select-none'}>
      <BarChartSeries
        top={top}
        left={left}
        width={width}
        height={height}
        xBandwidth={xBandwidth}
        yMax={yMax}
        barGroups={barGroups}
        showPlaceholder={showPlaceholder}
        focusedXAxisKey={focusedXAxisKey}
        focusedSeriesAxisKey={focusedSeriesAxisKey}
      />
      {disableScales ? null : (
        <BarChartSeriesAxisBottom
          data={data}
          width={width}
          left={left}
          height={seriesAxisHeight}
          numTicks={data.length}
          xScale={xScale}
          xBandwidth={xBandwidth}
          xColorScale={xColorScale}
          breakdownField={breakdownField}
          includeThumbnail={includeThumbnail}
          showPlaceholder={showPlaceholder}
          focusedKey={focusedSeriesAxisKey}
          setFocusedKey={setFocusedSeriesAxisKey}
          openData={openData}
          openMedia={openMedia}
          onExclude={onExclude}
          xKey={xKey}
        />
      )}
    </div>
  );
};
