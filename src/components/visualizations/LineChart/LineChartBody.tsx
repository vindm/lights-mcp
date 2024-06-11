import { Group } from '@visx/group';
import { Line } from '@visx/shape';
import { AnimatePresence, motion } from 'framer-motion';
import React, { Dispatch, SetStateAction, useContext, useMemo } from 'react';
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
import { TimeBucket } from '#/src/types/AdBreakdownModel';

export const LineChartBody = React.memo(
  (props: {
    data: Data[];
    keys: string[];
    xKey: string;
    yKey: string;
    seriesKey: string | null;
    focusedKey?: string | null;
    setFocusedKey: Dispatch<SetStateAction<string | null>>;
    xScale(key: any): number;
    yScale(key: any): number;
    colorScale(key: string): string;
    width: number;
    height: number;
    firstMeasurementLabel?: string;
    showPlaceholder?: boolean;
    disableToolTip?: boolean;
    stacked?: boolean;
    timeBucket?: TimeBucket;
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
      firstMeasurementLabel,
      stacked,
      showPlaceholder,
      disableToolTip,
      timeBucket,
      offsetX,
      offsetY,
      openData,
      adsAccount,
      includeThumbnail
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
          style={{
            marginLeft: `-${offsetX}px`,
            marginRight: `-${offsetX}px`
            // marginTop: `-${offsetX}px`
          }}
          width={width}
          height={height}
          viewBox={`0 0 ${width + offsetX * 2} ${height + offsetY * 2}`}
          onPointerMove={disableToolTip || showPlaceholder ? undefined : handleMouseOver}
          onPointerLeave={handleMouseLeave}
          pointerEvents={'bounding-box'}
          onClick={tooltipData ? () => openData?.(tooltipData) : undefined}
          className={classNames('relative z-10', tooltipData ? 'cursor-pointer' : '')}
        >
          <Group transform={`translate(${offsetX},${offsetY})`}>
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
            {tooltipData ? (
              <Line
                x1={tooltipData ? scales.x(tooltipData as Datum) : 0}
                x2={tooltipData ? scales.x(tooltipData as Datum) : 0}
                y1={0}
                y2={height - hoveredCircleWidth / 2}
                className={classNames('stroke-black/10', 'pointer-events-none')}
              />
            ) : null}
            {tooltipData ? (
              <Line
                x1={0}
                x2={width - hoveredCircleWidth / 2}
                y1={tooltipData ? scales.y(tooltipData as Datum) : 0}
                y2={tooltipData ? scales.y(tooltipData as Datum) : 0}
                className={classNames('stroke-black/10', 'pointer-events-none')}
              />
            ) : null}
            <AnimatePresence>
              {focusedKey ? (
                <motion.use
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  xlinkHref={`#${focusedKey}`}
                />
              ) : null}
            </AnimatePresence>
          </Group>
        </svg>

        {showPlaceholder ? null : (
          <LineChartTooltip
            tooltipOpen={tooltipOpen}
            tooltipData={tooltipData}
            tooltipLeft={tooltipLeft}
            tooltipTop={tooltipTop}
            timeBucket={timeBucket}
            xKey={xKey}
            yKey={yKey}
            xScale={xScale}
            series={series}
            label={firstMeasurementLabel}
            colorScale={colorScale}
            adsAccount={adsAccount}
            includeThumbnail={includeThumbnail}
          />
        )}
      </>
    );
  }
);
