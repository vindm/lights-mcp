'use client';
import { AnyScaleBand } from '@visx/shape/lib/types';
import getBandwidth from '@visx/shape/lib/util/getBandwidth';
import { useMemo } from 'react';
import { AdBreakdownResult } from '#/packages/answer/types/AdBreakdownResult';
import { buildBarSeries } from '#/src/components/visualizations/BarChart/series/buildBarSeries';
import { BarGroup, BarStack } from '#/src/components/visualizations/BarChart/series/types';
import { useBarsSummary } from '#/src/components/visualizations/BarChart/series/useBarsSummary';
import { AnyYScale } from '#/src/components/visualizations/Chart/types';
import { ColorScale, buildDataAxisKey } from '#/src/components/visualizations/utils';

export const useBarGroups = <Key extends undefined>(props: {
  data: AdBreakdownResult['result'];
  xKeys: string[];
  keys?: string[];
  keyGroups: string[][];
  relative?: boolean;
  x0Scale: AnyScaleBand;
  x1Scale: AnyScaleBand;
  yScale: Record<string, AnyYScale>;
  colorScale: ColorScale;
  height: number;
}): BarGroup[] => {
  const { data, keys, keyGroups, relative, xKeys, x0Scale, x1Scale, yScale, colorScale, height } =
    props;

  const barStackWidth = getBandwidth(x1Scale);

  const { getSummary } = useBarsSummary({
    data,
    keys,
    xKeys,
    keyGroups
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
        relative,
        width: barStackWidth,
        height,
        xKeys,
        colorScale
      });

      return {
        index: datumIndex,
        xKey: buildDataAxisKey(datum, xKeys),
        key: buildDataAxisKey(datum, xKeys),
        x0: x0Scale(buildDataAxisKey(datum, xKeys))!,
        width: barStackWidth,
        summary,
        barStacks,
        countAdId: datum.countAdId
      } as BarGroup;
    });
  }, [
    data,
    keyGroups,
    relative,
    xKeys,
    x0Scale,
    x1Scale,
    yScale,
    barStackWidth,
    getSummary,
    height,
    colorScale
  ]);

  return barGroups;
};
