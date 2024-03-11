import React from 'react';
import classNames from 'classnames';

export const AxisHeader = (props) => {
  const { side = 'left', top, label } = props;

  const length = label?.length || 0;

  return (
    <div className={'relative'}>
      <div
        className={classNames(
          'absolute top-0 flex items-center',
          length > 15
            ? side === 'left'
              ? 'left-0'
              : 'right-0'
            : side === 'left'
              ? 'right-0 translate-x-1/2'
              : 'left-0 -translate-x-1/2'
        )}
        style={{ height: `${top}px` }}
      >
        <span className={'text-gray-600 text-[10px] font-medium whitespace-nowrap'}>{label}</span>
      </div>
    </div>
  );
};
