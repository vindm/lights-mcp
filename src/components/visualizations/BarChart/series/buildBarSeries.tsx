import { AnyScaleBand } from '@visx/shape/lib/types';
import { scaleSeries } from '#/src/components/visualizations/BarChart/series/scaleSeries';
import { Bar, BarStack } from '#/src/components/visualizations/BarChart/series/types';
import { AnyYScale } from '#/src/components/visualizations/Chart/types';
import { ColorScale } from '#/src/components/visualizations/utils';
import { AxisConfig } from '#/src/types/AdBreakdownChartSettingsModel';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';

export const buildBarSeries = (props: {
  datum: AdBreakdownResult['result'][number];
  yScale: Record<string, AnyYScale>;
  x0Scale: AnyScaleBand;
  x1Scale: AnyScaleBand;
  keyGroups: string[][];
  width: number;
  height: number;
  relative: boolean;
  breakdownKey: string;
  colorScale: ColorScale;
}) => {
  const {
    datum,
    x0Scale,
    x1Scale,
    yScale,
    keyGroups,
    relative,
    breakdownKey,
    width,
    height,
    colorScale
  } = props;

  const barStacks: BarStack[] = keyGroups
    .map<BarStack | undefined>((keyGroup, keysGroupIndex) => {
      if (!keyGroup[0]) {
        return;
      }

      const totalValue = keyGroup.reduce<number>((acc, key) => acc + (datum[key] || 0), 0);

      const scale: AnyYScale = yScale[keyGroup[0]];
      const multiplier: number = totalValue && relative ? scale.domain()[1] / totalValue : 1;
      const series = scaleSeries(datum, keyGroup, scale, multiplier);

      const x: number = (x0Scale(datum[breakdownKey] || 0) || 0) + (x1Scale(keyGroup[0] || 0) || 0);

      const bars: Bar[] = keyGroup.map<Bar>((key, keyIndex) => ({
        key,
        x,
        y: series[key].position,
        index: keyIndex,
        width,
        height: series[key].size,
        value: datum[key] || 0,
        color: colorScale(key)
      }));

      const stackHeight: number = bars.reduce((acc, bar) => acc + bar.height, 0);
      const y = height - stackHeight;

      const barStack: BarStack = {
        key: keyGroup[0].replaceAll(' ', '_'),
        index: keysGroupIndex,
        x,
        y,
        width,
        height: stackHeight,
        xKey: datum[breakdownKey],
        value: totalValue,
        bars: bars.map((bar) => ({
          ...bar,
          y: bar.y + y
        }))
      };

      console.log({
        series,
        barStack
      });

      return barStack;
    })
    .filter(Boolean) as BarStack[];

  return barStacks;
};
