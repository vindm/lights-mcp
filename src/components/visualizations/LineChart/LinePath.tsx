import { area, line } from '@visx/shape';
import { LinePathProps } from '@visx/shape/lib/shapes/LinePath';
import { AddSVGProps } from '@visx/shape/lib/types';
import { AreaPathConfig } from '@visx/shape/lib/types/D3ShapeConfig';
import { motion } from 'framer-motion';
import React from 'react';
import { classNames } from '#/packages/ui';

export function LinePath<Datum>({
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

export function AreaPath<Datum>({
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

export function MotionPath<Datum>({
  d,
  color,
  strokeWidth,
  className,
  innerRef,
  initial = { pathLength: 0, d },
  animate = { pathLength: 1, d },
  exit = initial,
  ...restProps
}) {
  return (
    <motion.path
      layout
      d={d}
      initial={initial}
      animate={animate}
      exit={exit}
      className={classNames(`transition-all stroke-${color}`, className)}
      strokeWidth={strokeWidth}
      strokeOpacity={0.8}
      strokeLinecap='round'
      fill='none'
      {...restProps}
    />
  );
}
