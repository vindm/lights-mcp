'use client';
import { Group } from '@visx/group';
import { ScaleInput } from '@visx/scale';
import { Bar } from '@visx/shape';
import {
  Accessor,
  AddSVGProps,
  AnyScaleBand,
  BarGroup as BarGroupType,
  BaseBarGroupProps,
  DatumObject,
  GroupKey,
  PositionScale
} from '@visx/shape/lib/types';
import getBandwidth from '@visx/shape/lib/util/getBandwidth';
import cx from 'classnames';
import React, { useMemo } from 'react';

export type BarGroupProps<
  Datum extends DatumObject,
  Key extends GroupKey = GroupKey,
  X0Scale extends AnyScaleBand = AnyScaleBand,
  X1Scale extends AnyScaleBand = AnyScaleBand
> = BaseBarGroupProps<Datum, Key> & {
  /** Returns the value mapped to the x0 (group position) of a bar */
  x0: Accessor<Datum, ScaleInput<X0Scale>>;
  /** @visx/scale or d3-scale that takes an x0 value (position of group) and maps it to an x0 axis position of the group. */
  x0Scale: X0Scale;
  /** @visx/scale or d3-scale that takes a group key and maps it to an x axis position (within a group). */
  x1Scale: X1Scale;
  /** @visx/scale or d3-scale that takes an y value (Datum[key]) and maps it to a y axis position. */
  yScale: { [key: string]: PositionScale };
  /** Total height of the y-axis. */
  height: number;
  /** Override render function which is passed the computed BarGroups. */
  children?: (barGroups: BarGroupType<Key>[]) => React.ReactNode;
};

/**
 * Generates bar groups as an array of objects and renders `<rect />`s for each datum grouped by `key`. A general setup might look like this:
 *
 * ```js
 * const data = [{
 *  date: date1,
 *  key1: value,
 *  key2: value,
 *  key3: value
 * }, {
 *  date: date2,
 *  key1: value,
 *  key2: value,
 *  key3: value,
 * }];
 *
 * const x0 = d => d.date;
 * const keys = [key1, key2, key3];
 *
 * const x0Scale = scaleBand({
 *  domain: data.map(x0),
 *  padding: 0.2
 * });
 * const x1Scale = scaleBand({
 *  domain: keys,
 *  padding: 0.1
 * });
 * const yScale = scaleLinear({
 *   domain: [0, Math.max(...data.map(d => Math.max(...keys.map(key => d[key]))))]
 * });
 * const color = scaleOrdinal({
 *   domain: keys,
 *   range: [blue, green, purple]
 * });
 * ```
 *
 * Example: [https://airbnb.io/visx/bargroup](https://airbnb.io/visx/bargroup)
 */
export default function AdvancedBarGroup<
  Datum extends DatumObject,
  Key extends GroupKey = GroupKey,
  X0Scale extends AnyScaleBand = AnyScaleBand,
  X1Scale extends AnyScaleBand = AnyScaleBand
>({
  data,
  keys,
  keyGroups,
  className,
  top,
  left,
  x0,
  x0Scale,
  x1Scale,
  yScale,
  color,
  height,
  children,
  ...restProps
}: AddSVGProps<BarGroupProps<Datum, Key, X0Scale, X1Scale>, SVGRectElement>) {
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

  const barGroups: BarGroupType<Key>[] = useMemo(
    () =>
      data.map((group, i) => {
        const barStacks = keyGroups
          .map((keyGroup, j) => {
            const barX = x0Scale(x0(group)) + x1Scale(keyGroup[0]) || 0;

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
                height: barHeight,
                color: color(key, j)
              };
            });

            const stackHeight = height - Math.min(...bars.map((bar) => bar.y));
            const stackValue = bars.reduce((acc, bar) => acc + bar.value, 0);

            return {
              x: barX,
              y: height - stackHeight,
              key: keyGroup[0].replaceAll(' ', '_'),
              index: j,
              width: barWidth,
              height: stackHeight,
              value: stackValue,
              bars
            };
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
          key: x0(group).replaceAll(' ', '_'),
          x0: x0Scale(x0(group))!,
          width: barWidth,
          summary,
          barStacks
        };
      }),
    [data, keys, keyGroups, x0, x0Scale, x1Scale, yScale, barWidth, averages, height]
  );

  if (children) {
    return <>{children(barGroups)}</>;
  }

  return (
    <Group className={cx('visx-bar-group', className)} top={top} left={left}>
      {barGroups.map((barGroup) => (
        <Group key={`bar-group-${barGroup.index}-${barGroup.x0}`} left={barGroup.x0}>
          {barGroup.bars.map((bar) => (
            <Bar
              key={`bar-group-bar-${barGroup.index}-${bar.index}-${bar.value}-${bar.key}`}
              className={`fill-${bar.color}`}
              x={bar.x}
              y={bar.y}
              width={bar.width}
              height={bar.height}
            />
          ))}
        </Group>
      ))}
    </Group>
  );
}
