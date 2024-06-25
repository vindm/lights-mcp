import { area, line } from '@visx/shape';
import { LinePathProps } from '@visx/shape/lib/shapes/LinePath';
import { AddSVGProps } from '@visx/shape/lib/types';
import { AreaPathConfig } from '@visx/shape/lib/types/D3ShapeConfig';
import { motion } from 'framer-motion';
import React from 'react';
import { classNames } from '#/packages/ui';

export function MotionLinePath<Datum>({
  data = [],
  x,
  y,
  curve,
  defined = () => true,
  ...rest
}: AddSVGProps<LinePathProps<Datum>, SVGPathElement>) {
  const path = line<Datum>({ x, y, defined, curve });
  const dataPath = path(data);

  return <MotionPath {...rest} d={dataPath} />;
}

export function MotionAreaPath<Datum>({
  data = [],
  x,
  y0,
  y1,
  curve,
  defined = () => true,
  ...rest
}: AddSVGProps<AreaPathConfig<Datum> & { data: Datum[] }, SVGPathElement>) {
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

const defaultInitial = { opacity: 0, pathLength: 0 };
const defaultAnimate = { opacity: 1, pathLength: 1 };

export function MotionPath<Datum>({
  d,
  color,
  strokeWidth,
  className,
  opacity = 1,
  initial = { ...defaultInitial, opacity: 0 },
  animate = { ...defaultAnimate, opacity },
  exit = initial,
  ...restProps
}) {
  return (
    <motion.path
      d={d}
      initial={initial}
      animate={animate}
      exit={exit}
      className={classNames(`stroke-${color} transition-stroke duration-300 delay-50`, className)}
      strokeWidth={strokeWidth}
      strokeLinecap='round'
      fill='none'
      {...restProps}
    />
  );
}
