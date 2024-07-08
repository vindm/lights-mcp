import React from 'react';
import { classNames } from '#/packages/ui';
import { SvgElementProps } from '#/src/components/visualizations/Chart/types';

export const BarGroupOverlay: React.FC<
  SvgElementProps & {
    focused?: boolean;
  }
> = React.memo((props) => {
  const { width, height, left, top, focused } = props;

  return (
    <rect
      x={left}
      y={top}
      width={width}
      height={height}
      strokeLinecap={'round'}
      strokeLinejoin={'round'}
      pointerEvents={'none'}
      className={classNames(
        'fill-transparent transition-fill duration-500 pointer-events-none',
        focused ? 'fill-gray-100/60' : 'hover:fill-gray-100/60'
      )}
    />
  );
});
