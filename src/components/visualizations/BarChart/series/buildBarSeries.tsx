import { AnyScaleBand } from '@visx/shape/lib/types';
import { AdBreakdownResult } from '#/packages/answer/types/AdBreakdownResult';
import { Bar, BarStack } from '#/src/components/visualizations/BarChart/series/types';
import { scaleSeries } from '#/src/components/visualizations/Chart/scale/scaleSeries';
import { AnyYScale } from '#/src/components/visualizations/Chart/types';
import { ColorScale, buildDataAxisKey } from '#/src/components/visualizations/utils';

export const buildBarSeries = (props: {
  datum: AdBreakdownResult['result'][number];
  yScale: Record<string, AnyYScale>;
  x0Scale: AnyScaleBand;
  x1Scale: AnyScaleBand;
  keyGroups: string[][];
  width: number;
  height: number;
  relative: boolean;
  xKeys: string[];
  colorScale: ColorScale;
  summary: Record<string, number>;
}) => {
  const {
    datum,
    x0Scale,
    x1Scale,
    yScale,
    keyGroups,
    relative,
    xKeys,
    width,
    height,
    colorScale,
    summary
  } = props;

  const barStacks: BarStack[] = keyGroups
    .map<BarStack | undefined>((keyGroup, keysGroupIndex) => {
      if (!keyGroup[0]) {
        return;
      }

      const totalValue = keyGroup.reduce<number>((acc, key) => acc + (datum[key] || 0), 0);

      const scale: AnyYScale = yScale[keyGroup[0]];
      const multiplier: number = totalValue && relative ? scale.domain()[1] / totalValue : 1;

      const series = scaleSeries(datum, [...keyGroup].reverse(), scale, multiplier);

      const x: number =
        (x0Scale(buildDataAxisKey(datum, xKeys) || 0) || 0) + (x1Scale(keyGroup[0] || 0) || 0);

      let lastPos = 0;
      const bars: Bar[] = keyGroup
        .map<Bar>((key, keyIndex) => {
          const y = lastPos;

          lastPos += series[key].size;

          return [
            {
              key,
              x,
              y,
              index: keyIndex,
              width,
              height: series[key].size,
              value: datum[key] || 0,
              color: colorScale(key.replace('-prev', '')),
              countAdId: datum.countAdId
            }
          ];
        })
        .flat()
        .filter(Boolean);

      const stackHeight: number = bars.reduce((acc, bar) => acc + bar.height, 0);

      const barStack: BarStack = {
        key: keyGroup[0].replaceAll(' ', '_'),
        index: keysGroupIndex,
        x,
        y: height - stackHeight,
        width,
        height: stackHeight,
        xKey: buildDataAxisKey(datum, xKeys),
        value: totalValue,
        dashed: keyGroup[0].includes('-prev'),
        bars
      };

      return barStack;
    })
    .filter(Boolean) as BarStack[];

  return barStacks;
};
