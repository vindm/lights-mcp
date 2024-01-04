import React from 'react';
import classNames from 'classnames';

export const AxisHeader = (props) => (
  <div className={'relative'}>
    <div
      className={classNames(
        'absolute top-0 flex items-center',
        props.side === 'left' ? 'right-0 translate-x-1/2' : 'left-0 -translate-x-1/2'
      )}
      style={{ height: `${props.top}px` }}
    >
      <span className={'text-gray-600 text-[10px] font-medium whitespace-nowrap'}>
        {props.label}
      </span>
    </div>
  </div>
);
