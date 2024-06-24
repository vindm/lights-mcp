'use client';
import { AnyScaleBand } from '@visx/shape/lib/types';
import getBandwidth from '@visx/shape/lib/util/getBandwidth';
import { ScaleLinear, ScaleLogarithmic } from 'd3-scale';
import React, { useMemo } from 'react';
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
  key: string;
  value: number;
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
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
  height: number;
}): BarGroup[] => {
  const { data, keys, keyGroups, xKey, x0Scale, x1Scale, yScale, height } = props;

  const barWidth = getBandwidth(x1Scale);
  const emptyScaledValue = 2;
  const minScaledValue = 4;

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
    return data.map((group, i) => {
      const barStacks = keyGroups
        .map((keyGroup, j) => {
          const barX = x0Scale(group[xKey]) + x1Scale(keyGroup[0]) || 0;

          if (!keyGroup[0]) {
            return;
          }

          const extra = keyGroup.reduce((acc, key) => {
            const value = group[key] || 0;
            const scaledValue = yScale[key]?.(value) || 0;

            return (
              acc +
              (value === 0
                ? emptyScaledValue
                : Math.max(0, minScaledValue - (height - scaledValue)))
            );
          }, 0);

          let lastY = 0;
          let lastValue = 0;

          const bars = keyGroup.map((key, k) => {
            const scale = yScale[key];
            const normalizedScale =
              scale?.copy?.().range([scale.range()[0] + extra, scale.range()[1]]) || scale;

            const value = group[key] || 0;
            const totalValue = lastValue + value;
            const scaledY = scale?.(totalValue) || 0;

            const finalScaledY =
              height - scaledY < (totalValue === 0 ? emptyScaledValue : minScaledValue)
                ? height - (totalValue === 0 ? emptyScaledValue : minScaledValue)
                : normalizedScale?.(totalValue) || 0;

            const barHeight = Math.max(
              height - finalScaledY - lastY,
              value === 0 ? emptyScaledValue : minScaledValue
            );
            const barExtraHeight = barHeight - (height - finalScaledY);

            const barY = finalScaledY - barExtraHeight - lastY;

            lastY += barHeight;
            lastValue = totalValue;

            return {
              key: key.replaceAll(' ', '_'),
              value: group[key] || 0,
              x: barX,
              y: barY,
              width: barWidth,
              height: barHeight
            } as Bar;
          });

          const stackHeight = height - Math.min(...bars.map((bar) => bar.y));
          const stackValue = bars.reduce((acc, bar) => acc + bar.value, 0);

          return {
            x: barX,
            y: height - stackHeight,
            key: keyGroup[0].replaceAll(' ', '_'),
            xKey: group[xKey],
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
          (acc, key) => ({ ...acc, [key]: totals[key] && group[key] / totals[key] }),
          {}
        ),
        averages: keys.reduce((acc, key) => {
          return {
            ...acc,
            [key]: averages[key] && (group[key] - averages[key]) / averages[key]
          };
        }, {})
      };

      return {
        index: i,
        xKey: group[xKey],
        key: group[xKey].replaceAll(' ', '_'),
        x0: x0Scale(group[xKey])!,
        width: barWidth,
        summary,
        barStacks
      } as BarGroup;
    });
  }, [data, keys, keyGroups, xKey, x0Scale, x1Scale, yScale, barWidth, averages, height]);

  return barGroups;
};
