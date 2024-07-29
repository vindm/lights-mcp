import { Line } from '@visx/shape';
import { AnimatePresence, motion } from 'framer-motion';
import React from 'react';
import { classNames } from '#/packages/ui';
import { AreaSeries } from '#/src/components/visualizations/LineChart/series/AreaSeries';
import { LineSeries } from '#/src/components/visualizations/LineChart/series/LineSeries';
import { Datum, SeriesConfig, TooltipData } from '#/src/components/visualizations/LineChart/types';
import { hoveredCircleWidth } from '#/src/components/visualizations/LineChart/useLineChartTooltip';
import { ColorScale } from '#/src/components/visualizations/utils';

export const LineChartBody = React.memo(
  (
    props: SeriesConfig<number> & {
      id: string;
      xKey?: string;
      seriesKey?: string | null;
      focusedKey?: string;
      colorScale: ColorScale;
      width: number;
      height: number;
      stacked?: boolean;
      tooltipData?: TooltipData;
    }
  ) => {
    const {
      id,
      xKey,
      seriesKey,
      width,
      height,
      focusedKey,
      colorScale,
      stacked,
      tooltipData,
      series,
      ancestors,
      scales
    } = props;

    const finalFocusedKey = (seriesKey && tooltipData?.[seriesKey]) || focusedKey;

    return (
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className={'relative z-30'}
      >
        {stacked ? (
          <AreaSeries
            id={id}
            series={series}
            ancestors={ancestors}
            scales={scales}
            focusedKey={finalFocusedKey}
            colorScale={colorScale}
          />
        ) : (
          <LineSeries
            id={id}
            series={series}
            ancestors={ancestors}
            scales={scales}
            focusedKey={finalFocusedKey}
            colorScale={colorScale}
          />
        )}
        {focusedKey ? <use xlinkHref={`#${id}-${focusedKey}`} /> : null}
        <AnimatePresence>
          {tooltipData && xKey ? (
            <motion.circle
              key={`point-${finalFocusedKey}-${tooltipData?.[xKey]}`}
              cx={scales.x(tooltipData as Datum)}
              cy={scales.y(tooltipData as Datum)}
              initial={{ r: 0 }}
              animate={{ r: 6 }}
              exit={{ r: 0 }}
              className={classNames(
                `fill-white transition-stroke`,
                `stroke-[3px] stroke-${colorScale(finalFocusedKey)}`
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
            className={classNames('stroke-primary-5/50', 'pointer-events-none')}
            strokeDasharray={'4,4'}
          />
        ) : null}
        {tooltipData ? (
          <Line
            x1={hoveredCircleWidth / 2}
            x2={width - hoveredCircleWidth / 2}
            y1={tooltipData ? scales.y(tooltipData as Datum) : 0}
            y2={tooltipData ? scales.y(tooltipData as Datum) : 0}
            className={classNames('stroke-primary-5/50', 'pointer-events-none')}
            strokeDasharray={'4,4'}
          />
        ) : null}
      </svg>
    );
  }
);
