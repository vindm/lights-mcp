import { Group } from '@visx/group';
import { motion } from 'framer-motion';
import React from 'react';
import { classNames } from '#/packages/ui';
import { MotionBar } from '#/src/components/visualizations/BarChart/MotionBar';
import { MotionBarClipPath } from '#/src/components/visualizations/BarChart/MotionBarClipPath';
import { Bar } from '#/src/components/visualizations/BarChart/series/types';

interface MotionBarStackProps {
  id: string;
  index: number;
  yMax: number;
  x: number;
  y: number;
  width: number;
  height: number;
  label?: string | number;
  loading?: boolean;
  bars: Bar[];
  className?: string;
  focusedXAxisKey?: string;
  selected?: boolean;
}

export const MotionBarStack: React.FC<MotionBarStackProps> = React.memo((props) => {
  const {
    id,
    index,
    yMax,
    x,
    y,
    width,
    height,
    bars,
    loading,
    focusedXAxisKey,
    selected,
    ...rest
  } = props;

  const offset = Math.max(0.5, width / 10);

  return (
    <g {...rest} id={id} className={'bar-stack-wrapper'}>
      <defs>
        <MotionBarClipPath
          id={`clipPath${id}`}
          x={x + offset}
          y={y}
          width={bars[0].width - offset * 2}
          height={height}
          radius={bars[0].width / 3}
        />
      </defs>
      <Group clipPath={`url(#clipPath${id})`}>
        {bars.map((bar, barIndex) => {
          const focused = focusedXAxisKey === bar.key;

          return (
            <Group
              key={`${id}-${bar.index}-section-group`}
              pointerEvents={'none'}
              className={classNames(
                'transition-opacity',
                loading ? `animate-pulse` : '',
                loading || !focusedXAxisKey || focused
                  ? 'opacity-100'
                  : selected
                    ? 'opacity-80'
                    : 'opacity-30',
                focused ? '[&>:first-child]:stroke-black/20' : '',
                loading
                  ? null
                  : focused && selected
                    ? 'duration-100 delay-100'
                    : 'duration-300 delay-300'
              )}
            >
              {barIndex === 0 ? null : (
                <MotionBarLine
                  key={`${id}-${bar.index}-separator`}
                  bar={bar}
                  offset={offset}
                  yMax={yMax}
                />
              )}
              <MotionBar
                key={`${id}-${bar.index}-group-bar`}
                x={bar.x + offset}
                y={bar.y + (barIndex === 0 ? 0 : 1)}
                width={bar.width - offset * 2}
                height={bar.height - (barIndex === 0 ? 0 : 1)}
                yMax={yMax}
                index={(index + 1) * (barIndex + 1)}
                color={bar.color}
                radius={0}
              />
            </Group>
          );
        })}
      </Group>
      <Group>
        {bars.map((bar) => (
          <rect
            key={`${id}-${bar.index}-section-group-trigger`}
            data-group-key={bar.key}
            className={'bar-trigger '}
            fill={'none'}
            x={bar.x}
            y={bar.y}
            width={bar.width + offset * 2}
            height={bar.height}
            pointerEvents={'bounding-box'}
          />
        ))}
      </Group>
    </g>
  );
});

const MotionBarLine = React.memo((props) => {
  const { bar, offset, yMax } = props;

  return (
    <motion.line
      pointerEvents={'none'}
      transition={{
        duration: 0.5
      }}
      initial={{
        stroke: 'transparent',
        x1: bar.x + offset,
        x2: bar.x + offset + bar.width,
        y1: yMax,
        y2: yMax
      }}
      animate={{
        stroke: 'white',
        x1: bar.x + offset,
        x2: bar.x + offset + bar.width,
        y1: bar.y,
        y2: bar.y
      }}
      exit={{
        stroke: 'transparent',
        x1: bar.x + offset,
        x2: bar.x + offset + bar.width,
        y1: yMax,
        y2: yMax
      }}
    />
  );
});
