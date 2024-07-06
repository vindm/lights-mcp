'use client';
import { AnyScaleBand } from '@visx/shape/lib/types';
import getBandwidth from '@visx/shape/lib/util/getBandwidth';
import React, { useMemo } from 'react';
import { buildBarSeries } from '#/src/components/visualizations/BarChart/series/buildBarSeries';
import { BarGroup, BarStack } from '#/src/components/visualizations/BarChart/series/types';
import { useBarsSummary } from '#/src/components/visualizations/BarChart/series/useBarsSummary';
import { AnyYScale } from '#/src/components/visualizations/Chart/types';
import { ColorScale } from '#/src/components/visualizations/utils';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';

export const useBarGroups = <Key extends undefined>(props: {
  data: AdBreakdownResult['result'];
  xKey: string;
  keys: string[];
  keyGroups: string[][];
  x0Scale: AnyScaleBand;
  x1Scale: AnyScaleBand;
  yScale: Record<string, AnyYScale>;
  colorScale: ColorScale;
  height: number;
  relative: boolean;
}): BarGroup[] => {
  const { data, keys, keyGroups, xKey, x0Scale, x1Scale, yScale, colorScale, height, relative } =
    props;

  const barGroupWidth = getBandwidth(x1Scale);

  const { getSummary } = useBarsSummary({
    data,
    keys,
    xKey
  });

  const barGroups = useMemo<BarGroup[]>(() => {
    return data.map<BarGroup>((datum, datumIndex) => {
      const summary = getSummary(datum);

      const barStacks: BarStack[] = buildBarSeries({
        datum,
        yScale,
        x0Scale,
        x1Scale,
        keyGroups,
        width: barGroupWidth,
        height,
        breakdownKey: xKey,
        colorScale,
        relative
      });

      console.log({
        barStacks
      });

      return {
        index: datumIndex,
        xKey: datum[xKey],
        key: datum[xKey],
        x0: x0Scale(datum[xKey])!,
        width: barGroupWidth,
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
    barGroupWidth,
    getSummary,
    height,
    colorScale
  ]);

  return barGroups;
};
