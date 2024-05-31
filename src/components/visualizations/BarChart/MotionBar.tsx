import { Group } from '@visx/group';
import { motion } from 'framer-motion';
import React from 'react';
import { classNames } from '#/packages/ui';
import { DrawBarProps } from '#/src/components/visualizations/BarChart/utils';

export interface MotionBarProps extends DrawBarProps {
  key: string;
  index: number;
  yMax: number;
  color: string;
  opacity: number;
  className?: string;
}

export const MotionBar = (props: MotionBarProps) => {
  const { x, y, width, height, color, className, opacity = 1, ...rest } = props;

  return (
    <motion.rect
      className={classNames(color && `fill-${color} stroke-white stroke-[1px_0_0_0]`, className)}
      transition={{
        layout: {
          type: 'spring'
        },
        duration: 0.2
      }}
      initial={{
        x: x,
        y: y + height,
        width: width,
        height: 0,
        opacity: 0
      }}
      animate={{
        x: x,
        y: y,
        width: width,
        height: height,
        opacity: opacity
      }}
      exit={{
        x: x,
        y: y + height,
        width: width,
        height: 0,
        opacity: 0
      }}
      {...rest}
    />
  );
};

export const BarLabel = (props) => {
  const { x, y, width } = props;

  return (
    <Group left={x} top={y}>
      <rect
        // exit={{ x: props.x, y: props.yMax }}
        x={0}
        y={0 - 20}
        width={width}
        height={20}
        strokeLinecap={'round'}
        className={'fill-white/60 group-hover/bars:fill-gray-100/60 transition-all'}
      />
      <text
        x={width / 2}
        y={0 - (20 - 14.5)}
        // exit={{ x: props.x + props.width / 2, y: props.yMax }}
        // initial={{ x: x + width / 2, y: y - 8 }}
        className={
          'fill-gray-500 group-hover/bars:fill-black stroke-white stroke-4 text-xs font-sans font-medium '
        }
        paintOrder={'stroke'}
        width={width}
        textAnchor='middle'
      >
        {props.children}
      </text>
    </Group>
  );
};
