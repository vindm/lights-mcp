import React from 'react';
import { classNames } from '#/packages/ui';

export const Badge = (props) => {
  const { color, ...rest } = props;

  return (
    <div
      {...rest}
      className={classNames(
        'flex w-fit rounded py-1 px-2 text-xs whitespace-nowrap shadow-sm border truncate font-medium',
        {
          'bg-callout-1 border-callout-8/30 text-callout-8': color === 'callout',
          'bg-primary-2 border-primary-2 text-primary-7': color === 'primary',
          'bg-gray-200 border-gray-200 text-gray-700': color === 'neutral'
        },
        props.className
      )}
    />
  );
};
