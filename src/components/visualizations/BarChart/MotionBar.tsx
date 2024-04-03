import { Group } from '@visx/group';
import { Text } from '@visx/text';
import { motion } from 'framer-motion';
import React from 'react';
import { classNames } from '#/packages/ui';
import { getFieldLabel } from '#/src/components/visualizations/BarChart/utils';

interface DrawPathProps {
  index: number;
  yMax: number;
  x: number;
  y: number;
  width: number;
  height: number;
  radius: number;
  color: string;
  className?: string;
}

function drawBar(props: DrawPathProps) {
  const { x, y, width, height } = props;
  const radius = Math.min(Math.min(props.radius, height), width / 3);

  return `M${x} ${y + radius}
           A${radius} ${radius} 0 0 1 ${x + radius} ${y}
           H${x + width}
           V${y + height}
           H${x}
           V${y + radius}`;
}

export function MotionBar(
  props: DrawPathProps & {
    label?: string | number;
  }
) {
  const { label } = props;

  const initialDraw = drawBar({ ...props, height: 0, y: props.yMax });

  return (
    <Group>
      {label ? (
        <Group top={props.y} left={props.x}>
          <rect
            x={0}
            y={-20}
            width={props.width}
            height={18}
            strokeLinecap={'round'}
            className={'fill-white/60 group-hover/bars:fill-gray-100/60 transition-all'}
          />
          <text
            x={props.width / 2}
            y={-8}
            className={
              'fill-gray-500 group-hover/bars:fill-black stroke-white stroke-4 text-xs font-sans font-medium '
            }
            paintOrder={'stroke'}
            width={props.width}
            textAnchor='middle'
          >
            {label}
          </text>
        </Group>
      ) : null}
      <motion.path
        initial={{ d: initialDraw, opacity: 1 }}
        animate={{ d: drawBar(props), opacity: 1 }}
        exit={{ d: initialDraw, opacity: 0 }}
        className={classNames(`fill-${props.color}`, props.className)}
        layout
        transition={{
          layout: {
            type: 'spring'
          },
          duration: 0.4,
          delay: props.index * 0.012
        }}
      />
    </Group>
  );
}
