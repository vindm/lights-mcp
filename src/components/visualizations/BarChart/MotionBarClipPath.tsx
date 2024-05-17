import { AnimatePresence, motion } from 'framer-motion';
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
    <clipPath id={id}>
      <AnimatePresence>
        <motion.path
          transition={{
            layout: {
              type: 'spring'
            },
            duration: 0.2
          }}
          initial={{ d: initialDraw, opacity: 0 }}
          animate={{ d: drawBar(drawProps), opacity: 1 }}
          exit={{ d: initialDraw, opacity: 0 }}
        />
      </AnimatePresence>
    </clipPath>
  );
};
