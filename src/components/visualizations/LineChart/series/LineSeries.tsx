import { curveCatmullRom } from '@visx/curve';
import { AnimatePresence } from 'framer-motion';
import React from 'react';
import { MotionLinePath } from '#/src/components/visualizations/LineChart/MotionPath';
import { SeriesConfig } from '#/src/components/visualizations/LineChart/types';
import { normalizeKey } from '#/src/components/visualizations/utils';

export const LineSeries: React.FC<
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

        console.log(s.key, s);

        return (
          <g key={i} id={`${id}-${normalizeKey(s.key)}`}>
            <MotionLinePath
              curve={curveCatmullRom}
              strokeWidth={focused ? 4 : 2}
              data={s}
              color={colorScale(s.key)}
              transition={{
                duration: focused ? 0.1 : focusedKey ? 1 : 0.3
              }}
              opacity={!focusedKey || focused ? 1 : 0.5}
              pointerEvents={'stroke'}
              data-group-id={s.key}
              x={scales.x}
              y={scales.y}
            />
          </g>
        );
      })}
    </AnimatePresence>
  );
};
