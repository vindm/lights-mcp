import { curveCatmullRom } from '@visx/curve';
import { Group } from '@visx/group';
import { Circle } from '@visx/shape';
import { AnimatePresence, LayoutGroup } from 'framer-motion';
import React from 'react';
import { classNames } from '#/packages/ui';
import { AreaPath } from '#/src/components/visualizations/LineChart/LinePath';
import { SeriesConfig } from '#/src/components/visualizations/LineChart/types';

export const AreaSeries: React.FC<
  SeriesConfig & {
    focusedKey?: string | null;
    focusedXValue?: string | null;
    colorScale(key: string): string;
  }
> = (props) => {
  const { series, ancestors, scales, focusedKey, focusedXValue, colorScale } = props;

  return (
    <LayoutGroup>
      <Group>
        {series.map((s, i) => {
          const focused = s.key === focusedKey;
          const highlighted = !focusedKey || focused;
          const color = colorScale(s.key);

          return (
            <Group key={i} id={s.key}>
              <AnimatePresence>
                <AreaPath
                  data={s}
                  x={scales.x}
                  y0={scales.y0}
                  y1={scales.y1}
                  curve={curveCatmullRom}
                  className={classNames(
                    `transition-all fill-${color} stroke-${'white'}`,
                    highlighted ? 'opacity-100' : 'opacity-30'
                  )}
                />
              </AnimatePresence>
              {s.map((point, pointIndex) => {
                const selected = focused && ancestors.x(point) === focusedXValue;
                const radius = selected ? 6 : 0;

                return (
                  <Circle
                    key={`point-${pointIndex}`}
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
      </Group>
    </LayoutGroup>
  );
};
