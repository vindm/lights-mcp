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
        'fill-transparent opacity-60 transition-all pointer-events-none',
        focused ? 'fill-gray-100' : 'hover:fill-gray-100',
        focused ? 'stroke-neutral-2 stroke-[0_1px]' : 'hover:stroke-neutral-2 hover:stroke-[0_1px]'
      )}
    />
  );
});
