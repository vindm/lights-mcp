import { motion } from 'framer-motion';
import React from 'react';
import { classNames } from '#/packages/ui';
import { DrawBarProps } from '#/src/components/visualizations/BarChart/utils';

export interface MotionBarProps extends DrawBarProps {
  key: string;
  index: number;
  yMax: number;
  color: string;
  opacity?: number;
  className?: string;
}

export const MotionBar = React.memo((props: MotionBarProps) => {
  const { x, y, width, height, color, className, opacity = 1, ...rest } = props;

  return (
    <motion.rect
      className={classNames('', color && `fill-${color}`, className)}
      transition={{
        duration: 0.5
      }}
      pointerEvents={'none'}
      {...rest}
      initial={{
        x,
        y: y + height,
        width,
        height: 0
      }}
      animate={{
        x,
        y,
        width,
        height
      }}
      exit={{
        x,
        y: y + height,
        width: 0,
        height: 0,
        opacity: 0
      }}
    />
  );
});

export const BarLabel = React.memo(
  (props: { x: number; y: number; width: number; opacity: number }) => {
    const { x, y, width, opacity = 1 } = props;

    return (
      <motion.text
        x={width / 2}
        y={0 - (20 - 14.5)}
        className={
          'fill-gray-500 group-hover/bars:fill-black stroke-white stroke-[4px] text-xs font-sans font-medium '
        }
        paintOrder={'stroke'}
        textAnchor='middle'
        pointerEvents={'none'}
        transition={{
          duration: 0.5
        }}
        initial={{
          x,
          y,
          width,
          opacity: 0
        }}
        animate={{
          x,
          y,
          width,
          opacity
        }}
        exit={{
          x,
          y,
          width,
          opacity: 0
        }}
      >
        {props.children}
      </motion.text>
    );
  }
);
