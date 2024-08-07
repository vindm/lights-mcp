import { motion } from 'framer-motion';
import React, { useMemo } from 'react';
import { classNames } from '#/packages/ui';

export const ChartLabel = React.memo(
  (props: {
    x: number;
    y: number;
    xMin?: number;
    xMax: number;
    yMin?: number;
    yMax: number;
    delay?: number;
    width: number;
    opacity: number;
    className?: string;
    children?: React.ReactNode;
    textAnchor?: string;
  }) => {
    const {
      x,
      y,
      xMin = 0,
      xMax,
      yMin = 10,
      yMax,
      width = 50,
      opacity = 1,
      delay = 0.3,
      className,
      ...rest
    } = props;

    const adjustedX = x + width / 2;
    const adjustedY = y - (20 - 14.5);

    const isLeft = adjustedX < 20;
    const isRight = xMax - adjustedX < 20;
    const isTop = adjustedY < 10;
    const isBottom = yMax - adjustedY < 10;

    const finalX = Math.min(Math.max(xMin, adjustedX + (isLeft ? 2 : isRight ? -2 : 0)), xMax);
    const finalY = Math.min(Math.max(yMin, adjustedY + (isTop ? 0 : isBottom ? 0 : 0)), yMax);

    const textAnchor = isLeft ? 'start' : isRight ? 'end' : 'middle';

    // const variants = useMemo(
    //   () => ({
    //     hidden: {
    //       x: finalX,
    //       y: finalY,
    //       width,
    //       opacity: 0,
    //       transition: {
    //         duration: 0.3,
    //         delay: 0.1
    //       }
    //     },
    //     visible: {
    //       x: finalX,
    //       y: finalY,
    //       width,
    //       opacity,
    //       transition: {
    //         duration: 0.3,
    //         delay
    //       }
    //     }
    //   }),
    //   [finalX, finalY, opacity, width]
    // );

    return (
      <text
        x={finalX}
        y={finalY}
        width={width}
        className={classNames(
          'fill-gray-800 group-hover/bars:fill-black stroke-white stroke-2',
          'text-xs font-sans font-medium [text-shadow:0_0_4px_white] transition-all duration-300',
          opacity === 0 ? 'translate-y-1 opacity-0' : 'translate-y-0 opacity-100',
          className
        )}
        textAnchor={textAnchor}
        paintOrder={'stroke'}
        // pointerEvents={'none'}
        // variants={variants}
        // exit={'hidden'}
        // initial={'hidden'}
        // animate={opacity === 0 ? 'hidden' : 'visible'}
        {...rest}
      >
        {props.children}
      </text>
    );
  }
);
