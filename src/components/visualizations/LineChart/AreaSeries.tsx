import { curveCatmullRom } from '@visx/curve';
import { Group } from '@visx/group';
import { Area, AreaStack, Circle } from '@visx/shape';
import { AnyScaleBand, SeriesPoint } from '@visx/shape/lib/types';
import { motion } from 'framer-motion';
import React, { useMemo } from 'react';
import { classNames } from '#/packages/ui';
import { SeriesDatum } from '#/src/components/visualizations/LineChart/types';
import { placeholderColorScale } from '#/src/components/visualizations/utils';

type Datum = {
  x?: number;
  x0?: number;
  x1?: number;
  y?: number;
  y0?: number;
  y1?: number;
  data: Record<any, any>;
  key: string;
  index: number;
};

type SeriesPointWithKey = Datum[] & { key: string };

export const buildAreaStackedSeries = (props: {
  data: any[];
  keys: string[];
  xKey: string;
  yKey: string;
  seriesKey: string;
  xScale(key: any): number;
  yScale(key: any): number;
}) => {
  const { keys, data, xKey, xScale, yKey, yScale, seriesKey } = props;

  const series: any[] = Object.values(
    data
      .sort((a, b) => Number(a[xKey]) - Number(b[xKey]))
      .reduce(
        (acc, datum) => ({
          ...acc,
          [datum[xKey]]: {
            ...acc[datum[xKey]],
            [xKey]: datum[xKey],
            [datum[seriesKey]]: datum[yKey]
          }
        }),
        {}
      )
  );

  let prev: SeriesPoint<Datum> | null = null;
  const stackedSeries: SeriesPointWithKey[] = keys.map((key) => {
    const res: SeriesPoint<Datum> = series.reduce((acc, stack, i) => {
      const start = prev?.[i]?.y1 || 0;
      const datum: Datum = {
        x: stack[xKey],
        y0: start,
        y1: start + stack[key],
        data: stack,
        key,
        index: i
      };

      return [...(acc as Datum[]), datum];
    }, []);

    res.key = key;
    prev = res;

    return res;
  });

  const ancestors = {
    x: (d: Datum) => d.x,
    y0: (d: Datum) => d.y0,
    y1: (d: Datum) => d.y1
  };

  const scales = {
    x: (d: Datum) => xScale(ancestors.x(d)) ?? 0,
    y0: (d: Datum) => yScale(ancestors.y0(d)) ?? 0,
    y1: (d: Datum) => yScale(ancestors.y1(d)) ?? 0
  };

  return {
    series: stackedSeries,
    ancestors,
    scales
  };
};

export const AreaSeries = (props) => {
  const {
    keys,
    data,
    xKey,
    xScale,
    yKey,
    yScale,
    seriesKey,
    focusedKey,
    focusedXValue,
    colorScale
  } = props;

  const { series, ancestors, scales } = buildAreaStackedSeries({
    keys,
    data,
    xKey,
    xScale,
    yKey,
    yScale,
    seriesKey
  });

  return (
    <Group>
      {series.map((s) => {
        const focused = s.key === focusedKey;
        const highlighted = !focusedKey || focused;
        const color = colorScale(s.key);

        return (
          <Group key={s.key}>
            <Area
              data={s}
              curve={curveCatmullRom}
              className={classNames(
                `transition-all fill-${color} stroke-${color}`,
                highlighted ? 'opacity-70' : 'opacity-10'
              )}
              x={scales.x}
              y0={scales.y0}
              y1={scales.y1}
            />
            {s.map((point, pointIndex) => {
              const selected = focused && ancestors.x(point) === focusedXValue;
              const radius = selected ? 6 : 0;

              return (
                <Circle
                  key={`point-${s.key}-${pointIndex}`}
                  cx={scales.x(point)}
                  cy={scales.y1(point)}
                  r={radius}
                  className={classNames(
                    `dot transition-all`,
                    `stroke-[3px] stroke-${color}`,
                    selected ? 'fill-white' : `fill-${color}`
                  )}
                />
              );
            })}
          </Group>
        );
      })}
    </Group>
  );
};
