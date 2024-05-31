import { Group } from '@visx/group';
import { AnimatePresence, LayoutGroup } from 'framer-motion';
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
        <MotionBarClipPath
          id={`clipPath${id}`}
          x={x}
          y={y}
          width={width}
          height={height}
          radius={16}
        />
      </defs>
      {label ? (
        <BarLabel x={x} y={y} width={width}>
          {label}
        </BarLabel>
      ) : null}
      <Group clipPath={`url(#clipPath${id})`}>
        <AnimatePresence>
          {bars.map((bar, barIndex) => {
            const focused = focusedXAxisKey === bar.key;

            return (
              <MotionBar
                key={bar.key}
                x={bar.x}
                y={bar.y}
                yMax={yMax}
                index={(index + 1) * (barIndex + 1)}
                className={classNames(
                  'transition-all duration-500',
                  loading
                    ? `animate-pulse`
                    : `group-hover/bars:drop-shadow-[0_1px_1px_rgba(0,0,0,0.15)]`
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
            );
          })}
        </AnimatePresence>
      </Group>
    </g>
  );
};
