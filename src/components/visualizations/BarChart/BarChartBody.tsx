import { AnyScaleBand } from '@visx/shape/lib/types';
import React, { useContext } from 'react';
import { BarChartSeries } from '#/src/components/visualizations/BarChart/BarChartSeries';
import { BarChartSeriesAxisBottom } from '#/src/components/visualizations/BarChart/BarChartSeriesAxisBottom';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { IVisualizationData } from '#/src/components/visualizations/useVisualizationData/useVisualizationData';
import { ColorScale } from '#/src/components/visualizations/utils';

export const BarChartBody: React.FC<
  {
    barGroups?: any;
    top?: number;
    left?: number;
    width: number;
    height: number;
    seriesAxisHeight: number;
    yMax: number;
    xKeys: string[];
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
    yMax,
    xKeys,
    xScale,
    xBandwidth,
    xColorScale,
    showPlaceholder,
    includeThumbnail,
    openData,
    openMedia,
    onExclude
  } = props;

  const {
    id,
    adsAccountIds,
    currency,
    disableToolTip,
    disableScales,
    isStatic,
    breakdowns,
    focusedExternally
  } = useContext(ChartContext);

  return (
    <div className={'relative z-10 h-full select-none'}>
      <BarChartSeries
        id={id}
        adsAccountIds={adsAccountIds}
        currency={currency}
        disableToolTip={disableToolTip}
        disableScales={disableScales}
        isStatic={isStatic}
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
          id={id}
          adsAccountIds={adsAccountIds}
          breakdowns={breakdowns}
          data={data}
          width={width}
          left={left}
          height={seriesAxisHeight}
          numTicks={data.length}
          xKeys={xKeys}
          xScale={xScale}
          xBandwidth={xBandwidth}
          xColorScale={xColorScale}
          includeThumbnail={includeThumbnail}
          showPlaceholder={showPlaceholder}
          focusedExternally={focusedExternally}
          focusedKey={focusedSeriesAxisKey}
          setFocusedKey={setFocusedSeriesAxisKey}
          openData={openData}
          openMedia={openMedia}
          onExclude={onExclude}
        />
      )}
    </div>
  );
};
