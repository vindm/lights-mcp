import React from 'react';

export const AxisHeader = (props) => (
  <div className={'relative'}>
    <div className={'absolute top-0 flex items-center'} style={{ height: `${props.top}px` }}>
      <span className={'text-gray-600 text-[10px] font-medium whitespace-nowrap'}>
        {props.label}
      </span>
    </div>
  </div>
);
