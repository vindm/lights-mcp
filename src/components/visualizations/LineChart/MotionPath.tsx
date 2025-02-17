import { area, line } from '@visx/shape';
import { LinePathProps } from '@visx/shape/lib/shapes/LinePath';
import { AddSVGProps } from '@visx/shape/lib/types';
import { AreaPathConfig } from '@visx/shape/lib/types/D3ShapeConfig';
import { motion } from 'framer-motion';
import React, { memo, useMemo } from 'react';
import { classNames } from '#/packages/ui';

export const MotionLinePath = memo(
  <Datum,>(props: AddSVGProps<LinePathProps<Datum>, SVGPathElement>) => {
    const { data = [], x, y, curve, defined = () => true, ...rest } = props;

    const path = useMemo(
      () => line<Datum>({ x, y, defined: defined || (() => true), curve }),
      [x, y, defined, curve]
    );

    const dataPath = useMemo(() => path(data), [path, data]);

    return <MotionPath {...rest} d={dataPath} />;
  }
);

export const MotionAreaPath = memo(
  <Datum,>({
    data = [],
    x,
    y0,
    y1,
    curve,
    defined = () => true,
    ...rest
  }: AddSVGProps<AreaPathConfig<Datum> & { data: Datum[] }, SVGPathElement>) => {
    const path = area({
      x,
      y0,
      y1,
      defined,
      curve
    });
    const dataPath = path(data);

    return <MotionPath {...rest} d={dataPath} />;
  }
);

export const defaultMotionPathInitial = { opacity: 0, pathLength: 0 };
export const defaultMotionPathAnimate = { opacity: 1, pathLength: 1 };

export const MotionPath = memo((props: any) => {
  const {
    d,
    color,
    strokeWidth,
    className,
    opacity = 1,
    initial = {
      ...defaultMotionPathInitial,
      opacity: 0,
      strokeWidth: 1
    },
    animate = { ...defaultMotionPathAnimate, opacity, strokeWidth },
    exit = initial,
    isStatic = false,
    duration,
    transition = { duration },
    ...restProps
  } = props;

  return !isStatic ? (
    <motion.path
      initial={{ ...initial, d }}
      animate={{ ...animate, d }}
      exit={{ ...exit, d }}
      className={classNames(`stroke-${color} transition-stroke`, className)}
      strokeWidth={strokeWidth}
      strokeLinecap='round'
      fill='none'
      transition={transition}
      {...restProps}
    />
  ) : (
    <path
      d={d}
      className={classNames(`stroke-${color} transition-stroke transition-opacity`, className)}
      strokeWidth={strokeWidth}
      strokeLinecap='round'
      fill='none'
      opacity={opacity}
      {...restProps}
    />
  );
});
