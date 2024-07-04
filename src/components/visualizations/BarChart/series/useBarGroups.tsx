'use client';
import { AnyScaleBand } from '@visx/shape/lib/types';
import getBandwidth from '@visx/shape/lib/util/getBandwidth';
import { ScaleLinear, ScaleLogarithmic } from 'd3-scale';
import React, { useMemo } from 'react';
import { Datum } from '#/src/components/visualizations/LineChart/types';
import { ColorScale } from '#/src/components/visualizations/utils';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';

export type BarGroup = {
  index: number;
  key: string;
  xKey: string;
  x0: number;
  width: number;
  summary: {
    totals: number[];
    averages: number[];
  };
  barStacks: BarStack[];
};

export type BarStack = {
  x: number;
  y: number;
  key: string;
  xKey: string;
  index: number;
  width: number;
  height: number;
  value: number;
  bars: Bar[];
};

export type Bar = {
  index: number;
  key: string;
  value: number;
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
};

const emptyScaledValue = 2;
const minScaledValue = 4;

const lineSize = 1;

const scaleValues = (datum: Datum, keys: string[], scale: (val: any) => number, multiplier = 1) => {
  let lastTotalValue = 0;
  let lastScaledTotalValue = 0;

  const maxRange = scale.range()[0];

  const scaledValues = keys.reduce<Record<string, { scaledValue: number; diff: number }>>(
    (acc, key, i) => {
      const value = datum[key] || 0;
      const totalValue = lastTotalValue + value * multiplier;
      const scaledTotalValue = scale(totalValue) || 0;
      const scaledValue = lastScaledTotalValue - scaledTotalValue;

      const normalizedScaledValue =
        scaledValue >= maxRange
          ? maxRange - emptyScaledValue
          : Math.min(scaledValue, maxRange - minScaledValue);

      const normalizedScaledTotalValue = lastScaledTotalValue + normalizedScaledValue;

      const diff = normalizedScaledValue - scaledValue;

      console.log('bars norm', {
        scaledValue,
        maxRange,
        scaledTotalValue,
        lastScaledTotalValue,
        normalizedScaledValue
      });

      lastTotalValue = totalValue;
      lastScaledTotalValue = normalizedScaledTotalValue;

      return {
        ...acc,
        [key]: {
          diff,
          totalValue,
          scaledValue: normalizedScaledValue,
          scaledTotalValue: normalizedScaledTotalValue
        }
      };
    },
    {}
  );

  return scaledValues;
};

export const useBarGroups = <Key extends undefined>(props: {
  data: AdBreakdownResult['result'];
  xKey: string;
  keys: string[];
  keyGroups: string[][];
  x0Scale: AnyScaleBand;
  x1Scale: AnyScaleBand;
  yScale: Record<
    string,
    ScaleLinear<string | number, number> | ScaleLogarithmic<string | number, number>
  >;
  colorScale: ColorScale;
  height: number;
  relative: boolean;
}): BarGroup[] => {
  const { data, keys, keyGroups, xKey, x0Scale, x1Scale, yScale, colorScale, height, relative } =
    props;

  const barWidth = getBandwidth(x1Scale);
  const totals = useMemo(
    () =>
      data.reduce<Record<Key, number>>((acc, d) => {
        keys.forEach((key) => {
          acc[key] = (acc[key] || 0) + d[key];
        });

        return acc;
      }, {}),
    [data, keys]
  );

  const averages = useMemo(
    () =>
      keys.reduce<Record<Key, number>>(
        (acc, key) => ({
          ...acc,
          [key]: totals[key] / data.length
        }),
        {} as Record<Key, number>
      ),
    [keys, totals, data.length]
  );
  const barGroups = useMemo<BarGroup[]>(() => {
    return data.map((datum, i) => {
      const barStacks = keyGroups
        .map((keyGroup, j) => {
          if (!keyGroup[0]) {
            return;
          }

          const barX = x0Scale(datum[xKey]) + x1Scale(keyGroup[0]) || 0;

          const yTotal = keyGroup.reduce<number>((acc, key) => {
            const value = datum[key] || 0;

            return acc + value;
          }, 0);

          const scale = yScale[keyGroup[0]];
          const multiplier = yTotal && relative ? scale.domain()[1] / yTotal : 1;

          const scaledValues = scaleValues(datum, keyGroup, scale, multiplier);
          const extra = keyGroup.reduce<number>(
            (acc, key, i) => acc + (scaledValues[key].diff || 0),
            0
          );
          const normalizedScale = scale;

          console.log('bars', datum[xKey], extra, scaledValues);

          const normalizedScaledValues = scaleValues(datum, keyGroup, normalizedScale, multiplier);

          let lastY = 0;
          let start = 0;
          const bars = keyGroup.map((key, k) => {
            const scaledY = normalizedScaledValues[key].scaledTotalValue || 0;
            const barHeight = height - normalizedScaledValues[key].scaledValue;

            console.log('bars data', {
              key,
              prev: scale((start += datum[key] * multiplier)),
              value: normalizedScaledValues[key],
              height,
              lastY,
              scaledY,
              barHeight
            });

            lastY = scaledY;

            return {
              key: key,
              x: barX,
              y: scaledY,
              width: barWidth,
              height: barHeight,
              index: k,
              value: datum[key] || 0,
              color: colorScale(key)
            } as Bar;
          });

          const stackHeight = height - Math.min(...bars.map((bar) => bar.y));
          const stackValue = bars.reduce((acc, bar) => acc + bar.value, 0);

          return {
            x: barX,
            y: height - stackHeight,
            key: keyGroup[0].replaceAll(' ', '_'),
            xKey: datum[xKey],
            index: j,
            width: barWidth,
            height: stackHeight,
            value: stackValue,
            bars
          } as BarStack;
        })
        .filter(Boolean);

      const summary = {
        totals: keys.reduce(
          (acc, key) => ({ ...acc, [key]: totals[key] && datum[key] / totals[key] }),
          {}
        ),
        averages: keys.reduce((acc, key) => {
          return {
            ...acc,
            [key]: averages[key] && (datum[key] - averages[key]) / averages[key]
          };
        }, {})
      };

      return {
        index: i,
        xKey: datum[xKey],
        key: datum[xKey],
        x0: x0Scale(datum[xKey])!,
        width: barWidth,
        summary,
        barStacks
      } as BarGroup;
    });
  }, [
    data,
    keys,
    keyGroups,
    xKey,
    x0Scale,
    x1Scale,
    yScale,
    barWidth,
    averages,
    height,
    colorScale
  ]);

  return barGroups;
};
