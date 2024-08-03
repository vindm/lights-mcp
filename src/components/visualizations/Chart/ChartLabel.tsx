import { motion } from 'framer-motion';
import React from 'react';

export const ChartLabel = React.memo(
  (props: {
    x: number;
    y: number;
    width: number;
    opacity: number;
    children?: React.ReactNode;
    textAnchor?: string;
  }) => {
    const { x, y, width = 'fit-content', opacity = 1, ...rest } = props;

    return (
      <g>
        <motion.text
          className={
            'fill-gray-800 group-hover/bars:fill-black stroke-white stroke-[2px] text-xs font-sans font-medium [text-shadow:0_0_6px_white]'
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
          {...rest}
        >
          {props.children}
        </motion.text>
      </g>
    );
  }
);
