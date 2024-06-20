import { Circle, Line } from '@visx/shape';
import { AnimatePresence, motion } from 'framer-motion';
import React, { Dispatch, SetStateAction, useMemo } from 'react';
import { classNames } from '#/packages/ui';
import { LineChartTooltip } from '#/src/components/visualizations/LineChart/LineChartTooltip';
import { AreaSeries } from '#/src/components/visualizations/LineChart/series/AreaSeries';
import { buildAreaStackedSeries } from '#/src/components/visualizations/LineChart/series/buildAreaStackedSeries';
import { buildLineSeries } from '#/src/components/visualizations/LineChart/series/buildLineSeries';
import { LineSeries } from '#/src/components/visualizations/LineChart/series/LineSeries';
import { Data, Datum } from '#/src/components/visualizations/LineChart/types';
import {
  hoveredCircleWidth,
  useLineChartTooltip
} from '#/src/components/visualizations/LineChart/useLineChartTooltip';
import { ColorScale } from '#/src/components/visualizations/utils';
import { TimeBucket } from '#/src/types/AdBreakdownModel';
import { Breakdown } from '#/src/types/Breakdown';

export const LineChartBody = (props: {
  data: Data[];
  keys: string[];
  xKey: string;
  yKey: string;
  seriesKey: string | null;
  focusedKey?: string | null;
  setFocusedKey: Dispatch<SetStateAction<string | null>>;
  xScale(key: any): number;
  yScale(key: any): number;
  colorScale: ColorScale;
  xColorScale: ColorScale;
  width: number;
  height: number;
  firstMeasurementLabel?: string;
  showPlaceholder?: boolean;
  disableToolTip?: boolean;
  stacked?: boolean;
  timeBucket?: TimeBucket;
  breakdown: Breakdown;
}) => {
  const {
    keys,
    data,
    xKey,
    xScale,
    yKey,
    yScale,
    seriesKey,
    width,
    height,
    focusedKey,
    setFocusedKey,
    colorScale,
    xColorScale,
    firstMeasurementLabel,
    stacked,
    showPlaceholder,
    disableToolTip,
    timeBucket,
    openData,
    adsAccount,
    includeThumbnail,
    breakdown
  } = props;

  const buildSeries = stacked ? buildAreaStackedSeries : buildLineSeries;
  const { series, ancestors, scales } = useMemo(
    () =>
      buildSeries({
        keys,
        data,
        xKey,
        xScale,
        yKey,
        yScale,
        seriesKey
      }),
    [keys, data, xKey, xScale, yKey, yScale, seriesKey]
  );

  const {
    containerRef,
    tooltipData,
    tooltipLeft,
    tooltipTop,
    tooltipOpen,
    handleMouseOver,
    handleMouseLeave
  } = useLineChartTooltip({
    series,
    scales,
    width,
    height,
    focusedKey,
    setFocusedKey
  });
  //
  // console.log({
  //   series,
  //   scales,
  //   width,
  //   height,
  //   focusedKey,
  //   setFocusedKey
  // });

  const finalFocusedKey = (seriesKey && tooltipData?.[seriesKey]) || focusedKey;

  return (
    <>
      <svg
        ref={containerRef}
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        onPointerMove={disableToolTip || showPlaceholder ? undefined : handleMouseOver}
        onPointerLeave={handleMouseLeave}
        pointerEvents={'bounding-box'}
        onClick={tooltipData ? () => openData?.(tooltipData) : undefined}
        className={classNames('relative z-30', tooltipData ? 'cursor-pointer' : '')}
      >
        {stacked ? (
          <AreaSeries
            series={series}
            ancestors={ancestors}
            scales={scales}
            focusedKey={finalFocusedKey}
            focusedXValue={tooltipData?.[xKey]}
            colorScale={colorScale}
          />
        ) : (
          <LineSeries
            series={series}
            ancestors={ancestors}
            scales={scales}
            focusedKey={finalFocusedKey}
            focusedXValue={tooltipData?.[xKey]}
            colorScale={colorScale}
          />
        )}
        <AnimatePresence>
          {focusedKey ? (
            <motion.use
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              xlinkHref={`#${focusedKey}`}
            />
          ) : null}
          {tooltipData ? (
            <motion.circle
              key={`point-${finalFocusedKey}-${tooltipData?.[xKey]}`}
              cx={scales.x(tooltipData as Datum)}
              cy={scales.y(tooltipData as Datum)}
              initial={{ r: 0 }}
              animate={{ r: 6 }}
              exit={{ r: 0 }}
              className={classNames(
                `transition-stroke`,
                `stroke-[3px] stroke-${colorScale(finalFocusedKey)}`,
                `fill-white`
              )}
            />
          ) : null}
        </AnimatePresence>
        {tooltipData ? (
          <Line
            x1={tooltipData ? scales.x(tooltipData as Datum) : 0}
            x2={tooltipData ? scales.x(tooltipData as Datum) : 0}
            y1={0}
            y2={height}
            className={classNames('stroke-black/10', 'pointer-events-none')}
          />
        ) : null}
        {tooltipData ? (
          <Line
            x1={hoveredCircleWidth / 2}
            x2={width - hoveredCircleWidth / 2}
            y1={tooltipData ? scales.y(tooltipData as Datum) : 0}
            y2={tooltipData ? scales.y(tooltipData as Datum) : 0}
            className={classNames('stroke-black/10', 'pointer-events-none')}
          />
        ) : null}
      </svg>

      {showPlaceholder ? null : (
        <LineChartTooltip
          tooltipOpen={tooltipOpen}
          tooltipData={tooltipData}
          tooltipLeft={tooltipLeft}
          tooltipTop={tooltipTop}
          timeBucket={timeBucket}
          breakdown={breakdown}
          xKey={xKey}
          yKey={yKey}
          xScale={xScale}
          series={series}
          label={firstMeasurementLabel}
          colorScale={colorScale}
          xColorScale={xColorScale}
          adsAccount={adsAccount}
          includeThumbnail={includeThumbnail}
        />
      )}
    </>
  );
};
