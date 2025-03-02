import React, { memo } from 'react';
import { classNames } from '#/packages/ui';
import { SvgElementProps } from '#/src/components/visualizations/Chart/types';

export const BarGroupOverlay: React.FC<
  SvgElementProps & {
    focused?: boolean;
    className?: string;
  }
> = memo((props) => {
  const { className, width, height, left, top, focused, focusedExternally, ...rest } = props;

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
        focused ? (focusedExternally ? 'fill-gray-100/30' : 'fill-black/5') : 'fill-transparent'
      )}
      {...rest}
    />
  );
});
