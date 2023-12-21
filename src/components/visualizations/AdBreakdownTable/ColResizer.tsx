import React, { SyntheticEvent } from 'react';
import classNames from '#/src/utils/classNames';

export const ColResizer: React.FC<{
  isResizing?: boolean;
  onResize: (e: SyntheticEvent) => void;
}> = (props) => (
  <div
    className={classNames(
      'absolute right-0 top-0 h-full w-1 cursor-col-resize select-none touch-none bg-primary-5',
      props.isResizing ? 'opacity-100' : 'opacity-0 group-hover:opacity-80'
    )}
    onMouseDown={props.onResize}
    onTouchStart={props.onResize}
  />
);
