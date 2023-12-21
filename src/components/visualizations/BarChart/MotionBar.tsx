import React from 'react';
import { motion } from 'framer-motion';
import classNames from '#/src/utils/classNames';

interface DrawPathProps {
  index: number;
  yMax: number;
  x: number;
  y: number;
  width: number;
  height: number;
  radius: number;
  color: string;
  className?: string;
}

function drawBar(props: DrawPathProps) {
  const { x, y, width, height } = props;
  const radius = Math.min(Math.min(props.radius, height), width / 3);

  return `M${x} ${y + radius}
           A${radius} ${radius} 0 0 1 ${x + radius} ${y}
           H${x + width}
           V${y + height}
           H${x}
           V${y + radius}`;
}

export function MotionBar(props: DrawPathProps) {
  const initialDraw = drawBar({ ...props, height: 0, y: props.yMax });

  return (
    <motion.path
      initial={{ d: initialDraw, opacity: 1 }}
      animate={{ d: drawBar(props), opacity: 1 }}
      exit={{ d: initialDraw, opacity: 0 }}
      className={classNames(`fill-${props.color}`, props.className)}
      layout
      transition={{
        layout: {
          type: 'spring'
        },
        duration: 0.4,
        delay: props.index * 0.012
      }}
    />
  );
}
