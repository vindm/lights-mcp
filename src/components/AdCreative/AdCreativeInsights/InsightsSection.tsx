import React from 'react';

export const InsightsSection = (props) => (
  <div className={'flex flex-col gap-y-2 py-6'}>
    <div className={'flex flex-wrap items-center justify-between gap-x-2'}>
      <h3 className={'font-medium text-gray-900 text-sm'}>{props.title}</h3>
      {props.actions}
    </div>
    <div>{props.children}</div>
  </div>
);
