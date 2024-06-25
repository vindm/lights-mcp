import { Group } from '@visx/group';
import { AnimatePresence, motion } from 'framer-motion';
import React from 'react';
import { classNames } from '#/packages/ui';
import { BarLabel, MotionBar } from '#/src/components/visualizations/BarChart/MotionBar';
import { MotionBarClipPath } from '#/src/components/visualizations/BarChart/MotionBarClipPath';
import { Bar } from '#/src/components/visualizations/BarChart/series/useBarGroups';
import { ColorScale } from '#/src/components/visualizations/utils';

interface MotionBarStackProps {
  index: number;
  yMax: number;
  x: number;
  y: number;
  width: number;
  height: number;
  label?: string | number;
  loading?: boolean;
  bars: Bar[];
  colorScale: ColorScale;
  className?: string;
}

export const MotionBarStack: React.FC<MotionBarStackProps> = (props) => {
  const {
    id,
    index,
    barGroupKey,
    yMax,
    x,
    y,
    width,
    height,
    label,
    bars,
    loading,
    colorScale,
    focusedXAxisKey,
    focusedSeriesAxisKey,
    selected,
    ...rest
  } = props;

  return (
    <g {...rest} id={id}>
      <defs>
        <AnimatePresence>
          <MotionBarClipPath
            id={`clipPath${id}`}
            x={x}
            y={y}
            width={width}
            height={height}
            radius={16}
          />
        </AnimatePresence>
      </defs>
      <AnimatePresence>
        {label ? (
          <BarLabel x={x} y={y} width={width}>
            {label}
          </BarLabel>
        ) : null}
      </AnimatePresence>
      <Group clipPath={`url(#clipPath${id})`}>
        <AnimatePresence>
          {bars.map((bar, barIndex) => {
            const focused = focusedXAxisKey === bar.key;

            return (
              <g key={`${bar.key}-section-group`} className={loading ? `animate-pulse` : ''}>
                <MotionBar
                  key={`${barIndex}-section`}
                  data-group-key={bar.key}
                  x={bar.x}
                  y={bar.y}
                  yMax={yMax}
                  index={(index + 1) * (barIndex + 1)}
                  opacity={loading || !focusedXAxisKey || focused ? 1 : 0.2}
                  className={classNames(
                    `bar group-hover/bars:drop-shadow-[0_1px_1px_rgba(0,0,0,0.15)]`
                  )}
                  color={colorScale(bar.key, barIndex)}
                  transition={{
                    duration: focused && selected ? 0.1 : focusedSeriesAxisKey ? 1 : 0.3
                  }}
                  width={bar.width}
                  height={bar.height}
                  radius={0}
                />
                <AnimatePresence>
                  {barIndex === 0 ? null : (
                    <motion.line
                      key={`${bar.index}-separator`}
                      initial={{
                        stroke: 'transparent'
                      }}
                      animate={{
                        stroke: 'white',
                        x1: bar.x,
                        x2: bar.x + bar.width,
                        y1: bar.y + bar.height,
                        y2: bar.y + bar.height
                      }}
                      exit={{
                        stroke: 'transparent'
                      }}
                    />
                  )}
                </AnimatePresence>
              </g>
            );
          })}
        </AnimatePresence>
      </Group>
    </g>
  );
};
