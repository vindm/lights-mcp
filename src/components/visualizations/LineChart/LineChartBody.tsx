import { Line } from '@visx/shape';
import { AnimatePresence, motion } from 'framer-motion';
import React, { useCallback, useContext } from 'react';
import { classNames } from '#/packages/ui';
import { getFieldLabel } from '#/src/components/visualizations/BarChart/utils';
import { ChartContext } from '#/src/components/visualizations/Chart/ChartContext';
import { ChartLabel } from '#/src/components/visualizations/Chart/ChartLabel';
import { AreaSeries } from '#/src/components/visualizations/LineChart/series/AreaSeries';
import { LineSeries } from '#/src/components/visualizations/LineChart/series/LineSeries';
import { Datum, SeriesConfig, TooltipData } from '#/src/components/visualizations/LineChart/types';
import { ColorScale, normalizeKey } from '#/src/components/visualizations/utils';
import { useModelFields } from '#/src/hooks/useModelFields';

export const LineChartBody = React.memo(
  (
    props: Omit<React.ComponentProps<'svg'>, 'offset'> &
      SeriesConfig<number> & {
        id: string;
        xKey?: string;
        yKey?: string;
        seriesKey?: string | null;
        focusedKey?: string;
        colorScale: ColorScale;
        offset: { top: number; bottom: number; left: number; right: number };
        width: number;
        height: number;
        stacked?: boolean;
        tooltipData?: TooltipData;
      }
  ) => {
    const {
      id,
      xKey,
      yKey,
      seriesKey,
      width,
      height,
      focusedKey,
      colorScale,
      stacked,
      tooltipData,
      series,
      ancestors,
      scales,
      offset,
      ...rest
    } = props;

    const finalFocusedKey = (seriesKey && tooltipData?.[seriesKey]) || focusedKey;
    const focusedSeries = series.find((s) => s.key === focusedKey);

    const { adsAccountId, currency } = useContext(ChartContext);
    const { modelFieldsMap } = useModelFields(adsAccountId);
    const getPointLabel = useCallback(
      (datum: Datum) => datum && getFieldLabel(yKey, datum[yKey], modelFieldsMap, currency),
      [currency, modelFieldsMap, yKey]
    );

    const x = tooltipData ? scales.x(tooltipData as Datum) : 0;
    const y = tooltipData ? scales.y(tooltipData as Datum) : 0;

    return (
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className={'relative z-30'}
        {...rest}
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
        {focusedKey && !stacked ? <use xlinkHref={`#${id}-${focusedKey}`} /> : null}
        {tooltipData ? (
          <Line
            x1={x}
            x2={x}
            y1={offset.top}
            y2={height}
            className={'stroke-primary-5/50 pointer-events-none'}
            strokeDasharray={'4,4'}
          />
        ) : null}
        {tooltipData ? (
          <Line
            x1={offset.left}
            x2={width - offset.right}
            y1={y}
            y2={y}
            className={'stroke-primary-5/50 pointer-events-none'}
            strokeDasharray={'4,4'}
          />
        ) : null}
        <AnimatePresence>
          {focusedSeries?.map((datum) => {
            const x = scales.x(datum as Datum);
            const y = scales.y(datum as Datum);
            const focused = tooltipData?.[xKey] === datum?.[xKey];
            const label = getPointLabel(datum);
            const isLeft = x < 20;
            const isRight = width - x < 20;

            return (
              <React.Fragment
                key={`${id}-${normalizeKey(datum?.[xKey])}-${normalizeKey(datum?.[seriesKey])}-group`}
              >
                <ChartLabel
                  x={x + (isLeft ? 4 : isRight ? -4 : 0)}
                  y={Math.min(Math.max(10, y - 6), height)}
                  width={0}
                  opacity={1}
                  textAnchor={isLeft ? 'start' : isRight ? 'end' : 'middle'}
                >
                  {label}
                </ChartLabel>
                <motion.circle
                  cx={x}
                  cy={y}
                  initial={{ r: 0 }}
                  animate={{ r: focused ? 6 : 4 }}
                  exit={{ r: 0 }}
                  className={`fill-${colorScale(focusedKey)} stroke-1 stroke-black`}
                />
                <motion.circle
                  cx={x}
                  cy={y}
                  initial={{ r: 0 }}
                  animate={{ r: focused ? 5 : 1 }}
                  strokeWidth={focused ? 1 : 4}
                  className={classNames(
                    `stroke-white`,
                    focused ? 'fill-primary-5' : 'fill-primary-5'
                  )}
                  exit={{ r: 0 }}
                />
              </React.Fragment>
            );
          })}
        </AnimatePresence>
      </svg>
    );
  }
);
