import React from 'react';
import classNames from 'classnames';

export const Skeleton = (props) => {
  return (
    <div className={classNames('w-full h-6 rounded bg-black/10 animate-pulse', props.className)} />
  );
};
