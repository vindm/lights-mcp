import { motion } from 'framer-motion';
import React from 'react';
import { classNames } from '#/packages/ui';

export const BarChartLine = React.memo(
  (props: { top?: number; width: number; focusedBar: { x: number; y: number } }) => {
    const { top = 0, width, focusedBar } = props;

    return (
      <motion.line
        x1={0}
        x2={width}
        pointerEvents={'none'}
        className={classNames('stroke-primary-5/30', 'pointer-events-none')}
        transition={{
          duration: 0.5,
          delay: 0.3
        }}
        initial={{
          y1: focusedBar.y + top,
          y2: focusedBar.y + top,
          opacity: 0
        }}
        exit={{
          y1: focusedBar.y + top + 50,
          y2: focusedBar.y + top + 50,
          opacity: 0
        }}
        animate={{
          y1: focusedBar.y + top + 1,
          y2: focusedBar.y + top + 1,
          opacity: 1
        }}
      />
    );
  }
);
