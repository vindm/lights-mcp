import { motion } from 'framer-motion';
import React from 'react';
import { classNames } from '#/packages/ui';
import { Bar, BarStack } from '#/src/components/visualizations/BarChart/series/types';

export const BarChartLine = React.memo(
  (props: { top?: number; width: number; focusedBar: Bar; focusedBarStack: BarStack }) => {
    const { top = 0, width, focusedBar, focusedBarStack } = props;

    return (
      <motion.line
        x1={0}
        x2={width}
        pointerEvents={'none'}
        className={classNames('stroke-primary-5/50', 'pointer-events-none')}
        strokeDasharray={'4,4'}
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
          y1:
            focusedBarStack.y +
            focusedBar.y +
            top +
            (focusedBarStack.bars.indexOf(focusedBar) === 0 ? 0 : 2),
          y2:
            focusedBarStack.y +
            focusedBar.y +
            top +
            (focusedBarStack.bars.indexOf(focusedBar) === 0 ? 0 : 2),
          opacity: 1
        }}
      />
    );
  }
);
