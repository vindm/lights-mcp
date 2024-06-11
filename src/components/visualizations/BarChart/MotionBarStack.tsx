import { Group } from '@visx/group';
import { AnimatePresence, motion } from 'framer-motion';
import React from 'react';
import { classNames } from '#/packages/ui';
import {
  BarLabel,
  MotionBar,
  MotionBarProps
} from '#/src/components/visualizations/BarChart/MotionBar';
import { MotionBarClipPath } from '#/src/components/visualizations/BarChart/MotionBarClipPath';

interface MotionBarStackProps {
  index: number;
  yMax: number;
  x: number;
  y: number;
  width: number;
  height: number;
  label?: string | number;
  loading?: boolean;
  bars: MotionBarProps[];
  className?: string;
}

export const MotionBarStack: React.FC<MotionBarStackProps> = (props) => {
  const {
    id,
    index,
    yMax,
    x,
    y,
    width,
    height,
    label,
    bars,
    loading,
    focusedXAxisKey,
    setFocusedXAxisKey,
    ...rest
  } = props;

  return (
    <g {...rest}>
      <defs>
        <AnimatePresence>
          <MotionBarClipPath
            key={`${id}-clip`}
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
          <BarLabel key={`${id}-label`} x={x} y={y} width={width}>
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
                  key={`${bar.key}-section`}
                  x={bar.x}
                  y={bar.y}
                  yMax={yMax}
                  index={(index + 1) * (barIndex + 1)}
                  className={classNames(
                    `group-hover/bars:drop-shadow-[0_1px_1px_rgba(0,0,0,0.15)]`,
                    'transition-[fill] delay-200 duration-300'
                  )}
                  color={bar.color}
                  width={bar.width}
                  height={bar.height}
                  radius={0}
                  opacity={!focusedXAxisKey || focused ? 1 : 0.2}
                  pointerEvents={'bounding-box'}
                  onPointerMove={() => {
                    setFocusedXAxisKey(bar.key);
                  }}
                  onPointerLeave={() => {
                    setFocusedXAxisKey(null);
                  }}
                />
                <AnimatePresence>
                  {barIndex === 0 ? null : (
                    <motion.line
                      key={`${bar.key}-separator`}
                      initial={{
                        stroke: 'transparent',
                        x1: bar.x,
                        x2: bar.x + bar.width,
                        y1: bar.y + bar.height,
                        y2: bar.y + bar.height
                      }}
                      animate={{
                        stroke: 'white',
                        x1: bar.x,
                        x2: bar.x + bar.width,
                        y1: bar.y + bar.height,
                        y2: bar.y + bar.height
                      }}
                      exit={{
                        stroke: 'transparent',
                        x1: bar.x,
                        x2: bar.x + bar.width,
                        y1: bar.y + bar.height,
                        y2: bar.y + bar.height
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
