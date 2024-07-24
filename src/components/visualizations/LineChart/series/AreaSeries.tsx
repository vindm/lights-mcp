import { curveCatmullRom } from '@visx/curve';
import { Group } from '@visx/group';
import { AnimatePresence } from 'framer-motion';
import React from 'react';
import { classNames } from '#/packages/ui';
import { MotionAreaPath } from '#/src/components/visualizations/LineChart/MotionPath';
import { SeriesConfig } from '#/src/components/visualizations/LineChart/types';

export const AreaSeries: React.FC<
  SeriesConfig & {
    id: string;
    focusedKey?: string | null;
    colorScale(key: string): string;
  }
> = (props) => {
  const { id, series, scales, focusedKey, colorScale } = props;

  return (
    <AnimatePresence>
      {series.map((s, i) => {
        const focused = s.key === focusedKey;
        const color = colorScale(s.key);

        return (
          <MotionAreaPath
            key={`${id}-${s.key}_area`}
            data={s}
            x={scales.x}
            y0={scales.y0}
            y1={scales.y1}
            curve={curveCatmullRom}
            opacity={!focusedKey || focused ? 1 : 0.2}
            transition={{
              duration: focused ? 0.1 : focusedKey ? 1 : 0.3
            }}
            className={classNames(
              `fill-${color} stroke-1`,
              focused
                ? `stroke-2 stroke-${color}`
                : focusedKey
                  ? 'stroke-1 stroke-white/20'
                  : 'stroke-1 stroke-white'
            )}
          />
        );
      })}
    </AnimatePresence>
  );
};
