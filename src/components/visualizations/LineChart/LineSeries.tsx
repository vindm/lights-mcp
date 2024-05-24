import { curveCatmullRom } from '@visx/curve';
import { Group } from '@visx/group';
import { Circle } from '@visx/shape';
import React from 'react';
import { classNames } from '#/packages/ui';
import { LinePath } from '#/src/components/visualizations/LineChart/LinePath';
import { Series, SeriesDatum } from '#/src/components/visualizations/LineChart/types';
import { placeholderColorScale } from '#/src/components/visualizations/utils';

export const buildLineSeries = (props: {
  data: any[];
  keys: string[];
  xKey: string;
  yKey: string;
  seriesKey: string;
  xScale(key: any): number;
  yScale(key: any): number;
}) => {
  const { keys, data, xKey, xScale, yKey, yScale, seriesKey } = props;

  const series: Series[] = keys.map((k) => {
    const values = seriesKey ? data.filter((d) => d[seriesKey] === k) : data;

    const d: { x: any; y: number; key: string }[] = values.map((d) => ({
      ...d,
      x: d[xKey],
      y: d[yKey],
      key: k
    }));

    d.sort((a, b) => Number(a.x) - Number(b.x));
    d.key = k;

    return d;
  });

  const ancestors = {
    x: (d: SeriesDatum) => d.x,
    y: (d: SeriesDatum) => d.y
  };

  const scales = {
    x: (d: SeriesDatum) => xScale(ancestors.x(d)) ?? 0,
    y: (d: SeriesDatum) => yScale(ancestors.y(d)) ?? 0
  };

  return {
    series,
    ancestors,
    scales
  };
};

export const LineSeries = (props) => {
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

  const { series, ancestors, scales } = buildLineSeries({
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
        const color = highlighted ? colorScale(s.key) : placeholderColorScale();

        return (
          <Group key={s.key} id={s.key}>
            <LinePath
              curve={curveCatmullRom}
              strokeWidth={focused ? 4 : 2}
              data={s}
              color={color}
              x={scales.x}
              y={scales.y}
            />
            {s.map((point, pointIndex) => {
              const selected = focused && ancestors.x(point) === focusedXValue;
              const radius = selected ? 6 : highlighted ? 2 : 0;

              return (
                <Circle
                  key={`point-${s.key}-${pointIndex}`}
                  cx={scales.x(point)}
                  cy={scales.y(point)}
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
      {focusedKey ? <use xlinkHref={`#${focusedKey}`} /> : null}
    </Group>
  );
};
