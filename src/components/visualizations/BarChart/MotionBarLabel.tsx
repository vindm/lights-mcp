import { motion } from 'framer-motion';
import React from 'react';

export const MotionBarLabel = React.memo(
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
          duration: 0.3,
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
          opacity: 0,
          transition: {
            delay: 0,
            opacity: {
              duration: 0.3,
              delay: 0
            }
          }
        }}
      >
        {props.children}
      </motion.text>
    );
  }
);
