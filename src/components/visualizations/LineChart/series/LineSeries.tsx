import { curveCatmullRom } from '@visx/curve';
import { AnimatePresence } from 'framer-motion';
import React, { memo } from 'react';
import { MotionLinePath } from '#/src/components/visualizations/LineChart/MotionPath';
import { SeriesConfig } from '#/src/components/visualizations/LineChart/types';
import { normalizeKey } from '#/src/components/visualizations/utils';

export const LineSeries: React.FC<
  SeriesConfig & {
    id: string;
    focusedKey?: string | null;
    colorScale(key: string): string;
    positive?: boolean;
  }
> = memo((props) => {
  const { id, series, scales, focusedKey, colorScale, positive } = props;

  return (
    <AnimatePresence>
      {series.map((s, i) => {
        const focused = s.key === focusedKey;

        return s.length ? (
          <g key={i} id={`${id}-${normalizeKey(s.key)}`}>
            <MotionLinePath
              curve={curveCatmullRom}
              strokeWidth={focused ? 4 : 2}
              data={s}
              color={
                positive === undefined ? colorScale(s.key) : positive ? 'accent-1' : 'accent-6'
              }
              duration={focused ? 0.1 : focusedKey ? 1 : 0.3}
              opacity={!focusedKey || focused ? 1 : 0.5}
              pointerEvents={'stroke'}
              data-group-id={s.key}
              x={scales.x}
              y={scales.y}
            />
            {s[0].prev ? (
              <MotionLinePath
                isStatic
                strokeDasharray={'4,4'}
                curve={curveCatmullRom}
                strokeWidth={focused ? 2 : 2}
                data={s}
                color={
                  positive === undefined ? colorScale(s.key) : positive ? 'accent-1' : 'accent-6'
                }
                duration={focused ? 0.1 : focusedKey ? 1 : 0.3}
                opacity={!focusedKey || focused ? 1 : 0.5}
                pointerEvents={'stroke'}
                data-group-id={s.key}
                x={(d) => scales.x(d)}
                y={(d) => scales.y({ ...d, y: d.prev?.y || 0 })}
              />
            ) : null}
          </g>
        ) : null;
      })}
    </AnimatePresence>
  );
});
