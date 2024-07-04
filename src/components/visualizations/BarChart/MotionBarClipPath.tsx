import { motion } from 'framer-motion';
import React from 'react';
import { DrawBarProps, drawBar } from '#/src/components/visualizations/BarChart/utils';

export const MotionBarClipPath = (
  props: DrawBarProps & {
    id: string;
  }
) => {
  const { id, ...drawProps } = props;

  const initialDraw = drawBar({ ...drawProps, height: 0, y: props.y + props.height });

  return (
    <clipPath id={id} pointerEvents={'none'}>
      <motion.path
        transition={{
          duration: 0.5
        }}
        initial={{ d: initialDraw }}
        animate={{ d: drawBar(drawProps) }}
        exit={{ d: initialDraw }}
      />
    </clipPath>
  );
};
