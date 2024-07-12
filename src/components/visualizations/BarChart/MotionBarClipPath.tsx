import { motion } from 'framer-motion';
import React from 'react';
import { useWhyDidYouUpdate } from '#/packages/ui';
import { DrawBarProps, drawBar } from '#/src/components/visualizations/BarChart/utils';

export const MotionBarClipPath = (
  props: DrawBarProps & {
    id: string;
  }
) => {
  const { id, ...drawProps } = props;

  const initialDraw = drawBar({ ...drawProps });

  return (
    <clipPath id={id} pointerEvents={'none'}>
      <motion.path
        layout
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
