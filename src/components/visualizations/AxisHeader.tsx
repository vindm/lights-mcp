import React from 'react';
import classNames from 'classnames';

export const AxisHeader = (props) => {
  const { side = 'left', top, label } = props;
  return (
    <div className={'relative'}>
      <div
        className={classNames(
          'absolute top-0 flex items-center',
          side === 'left' ? 'right-0 translate-x-1/2' : 'left-0 -translate-x-1/2'
        )}
        style={{ height: `${top}px` }}
      >
        <span className={'text-gray-600 text-[10px] font-medium whitespace-nowrap'}>{label}</span>
      </div>
    </div>
  );
};
