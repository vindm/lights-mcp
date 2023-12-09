import React from 'react';
import classNames from 'classnames';

export const Skeleton: React.FC<{
  className?: string;
  wFull?: boolean;
  hFull?: boolean;
}> = (props) => {
  return (
    <div
      className={classNames(
        'h-8 rounded bg-black/10 animate-pulse',
        { 'w-full': props.wFull, 'h-full': props.hFull },
        props.className
      )}
    />
  );
};
