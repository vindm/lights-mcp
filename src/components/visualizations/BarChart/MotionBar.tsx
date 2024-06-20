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
      className={classNames(
        'transition-[fill] delay-200 duration-300',
        color && `fill-${color}`,
        className
      )}
      {...rest}
      transition={{
        duration: 0.3
      }}
      initial={{
        x,
        y: y + height,
        width,
        height: 0,
        opacity: 0
      }}
      animate={{
        x,
        y,
        width,
        height,
        opacity: 1
      }}
      exit={{
        x,
        y: y + height,
        height: 0,
        opacity: 0
      }}
    />
  );
};

export const BarLabel = (props) => {
  const { x, y, width } = props;

  return (
    <motion.g
      height={20}
      transition={{
        duration: 0.3
      }}
      initial={{
        x,
        y,
        width
      }}
      animate={{
        x,
        y,
        width
      }}
      exit={{
        x,
        y,
        width,
        opacity: 0
      }}
    >
      <rect
        x={0}
        y={0 - 20}
        width={width}
        height={20}
        strokeLinecap={'round'}
        className={'fill-white/60 group-hover/bars:fill-gray-100/60 transition-[fill]'}
      />
      <text
        x={width / 2}
        y={0 - (20 - 14.5)}
        className={
          'fill-gray-500 group-hover/bars:fill-black stroke-white stroke-4 text-xs font-sans font-medium '
        }
        paintOrder={'stroke'}
        textAnchor='middle'
      >
        {props.children}
      </text>
    </motion.g>
  );
};
