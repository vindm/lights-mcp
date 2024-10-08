import { curveCatmullRom } from '@visx/curve';
import { AnimatePresence } from 'framer-motion';
import React from 'react';
import { classNames } from '#/packages/ui';
import { MotionAreaPath } from '#/src/components/visualizations/LineChart/MotionPath';
import { SeriesConfig } from '#/src/components/visualizations/LineChart/types';
import { normalizeKey } from '#/src/components/visualizations/utils';

export const AreaSeries: React.FC<
  SeriesConfig & {
    id: string;
    focusedKey?: string | null;
    colorScale(key: string): string;
  }
> = React.memo((props) => {
  const { id, series, scales, focusedKey, colorScale } = props;

  return (
    <AnimatePresence>
      {series.map((s, i) => {
        const focused = s.key === focusedKey;
        const color = colorScale(s.key);

        return s.length ? (
          <g key={i}>
            <MotionAreaPath
              data={s}
              key={`${id}-${normalizeKey(s.key)}-${s.x}_area`}
              pointerEvents={'fill'}
              data-group-id={s.key}
              x={scales.x}
              y0={scales.y0}
              y1={scales.y1}
              curve={curveCatmullRom}
              opacity={!focusedKey || focused ? 1 : 0.5}
              transition={{
                duration: focused ? 0.1 : focusedKey ? 1 : 0.3
              }}
              className={classNames(
                `fill-${color} transition-all ease-in`,
                focused ? `stroke-1 stroke-black/80` : 'stroke-1 stroke-white'
              )}
            />
          </g>
        ) : null;
      })}
    </AnimatePresence>
  );
});
