import { motion } from 'framer-motion';
import React from 'react';
import { classNames } from '#/packages/ui';
import { DrawBarProps } from '#/src/components/visualizations/BarChart/utils';

export interface MotionBarProps extends Omit<DrawBarProps, 'radius'> {
  index: number;
  yMax: number;
  color: string;
  opacity?: number;
  className?: string;
}

export const MotionBar = React.memo((props: MotionBarProps) => {
  const { x, y, yMax, width, height, color, className, opacity = 1, ...rest } = props;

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
        y: yMax,
        width,
        height
      }}
      animate={{
        x,
        y,
        width,
        height
      }}
      exit={{
        x,
        y: yMax,
        width: 0,
        height,
        opacity: 0
      }}
    />
  );
});

export const BarLabel = React.memo(
  (props: { x: number; y: number; width: number; opacity: number; children?: React.ReactNode }) => {
    const { x, y, width, opacity = 1 } = props;

    return (
      <motion.text
        className={
          'fill-gray-500 group-hover/bars:fill-black stroke-white stroke-[4px] text-xs font-sans font-medium '
        }
        paintOrder={'stroke'}
        textAnchor='middle'
        pointerEvents={'none'}
        transition={{
          opacity: {
            duration: 0.3,
            delay: 0.3
          }
        }}
        initial={{
          x: x + width / 2,
          y: y - (20 - 14.5 - 10),
          width,
          opacity: 0
        }}
        animate={{
          x: x + width / 2,
          y: y - (20 - 14.5),
          width,
          opacity
        }}
        exit={{
          x: x + width / 2,
          y: y - (20 - 14.5 - 10),
          width,
          opacity: 0
        }}
      >
        {props.children}
      </motion.text>
    );
  }
);
