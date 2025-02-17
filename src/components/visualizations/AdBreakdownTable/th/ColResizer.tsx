import React, { SyntheticEvent, memo } from 'react';
import { classNames } from '#/packages/ui';

export const ColResizer: React.FC<{
  isResizing?: boolean;
  onResize: (e: SyntheticEvent) => void;
}> = memo((props) => (
  <div
    className={classNames(
      'absolute right-0 top-0 h-full w-1 cursor-col-resize select-none touch-none bg-primary-500',
      props.isResizing ? 'opacity-100' : 'transition-opacity opacity-0 group-hover:opacity-80'
    )}
    onPointerDown={props.onResize}
  />
));
