import React from 'react';
import { classNames } from '#/packages/ui';
import { SvgElementProps } from '#/src/components/visualizations/Chart/types';

export const BarGroupOverlay: React.FC<
  SvgElementProps & {
    focused?: boolean;
    className?: string;
  }
> = React.memo((props) => {
  const { className, width, height, left, top, focused, ...rest } = props;

  return (
    <rect
      x={left}
      y={top}
      width={width}
      height={height}
      strokeLinecap={'round'}
      strokeLinejoin={'round'}
      className={classNames(
        className,
        'fill-transparent transition-fill duration-100',
        focused ? 'fill-gray-100/60' : 'hover:fill-gray-100/60'
      )}
      {...rest}
    />
  );
});
