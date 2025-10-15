import { curveCatmullRom } from '@visx/curve';
import { LinearGradient } from '@visx/gradient';
import { AnimatePresence } from 'framer-motion';
import React, { memo } from 'react';
import { classNames } from '#/packages/ui';
import { MotionAreaPath } from '#/src/components/visualizations/LineChart/MotionPath';
import { SeriesConfig } from '#/src/components/visualizations/LineChart/types';
import { normalizeKey } from '#/src/components/visualizations/utils';

const gradientColors = {
  positive: {
    dark: '#2f4536',
    light: '#c2e0cc '
  },
  negative: {
    dark: '#3d2828',
    light: '#f5c9c9'
  }
};

export const AreaSeries: React.FC<
  SeriesConfig & {
    id: string;
    focusedKey?: string | null;
    colorScale(key: string): string;
    gradient?: boolean;
    positive?: boolean;
  }
> = memo((props) => {
  const { id, series, scales, focusedKey, colorScale, gradient, positive } = props;
  const isDark = document.body.classList.contains('dark');

  return (
    <AnimatePresence>
      {series.map((s, i) => {
        const focused = s.key === focusedKey;
        const color = colorScale(s.key);

        return s.length ? (
          <g key={i}>
            {gradient ? (
              <LinearGradient
                id={`gradient-${s.key}`}
                from={
                  positive === undefined
                    ? colorScale(s.key)
                    : positive
                      ? gradientColors.positive[isDark ? 'dark' : 'light']
                      : gradientColors.negative[isDark ? 'dark' : 'light']
                }
                to={isDark ? 'black' : 'white'}
              />
            ) : null}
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
              duration={focused ? 0.1 : focusedKey ? 1 : 0.3}
              className={classNames(
                `transition-all ease-in`,
                gradient ? 'border-t-2 border-black' : `fill-${color}`,
                focused ? `stroke-1 stroke-black/80` : 'stroke-1 stroke-white'
              )}
              fill={gradient ? `url(#gradient-${s.key})` : undefined}
            />
          </g>
        ) : null;
      })}
    </AnimatePresence>
  );
});
