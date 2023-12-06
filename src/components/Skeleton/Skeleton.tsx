import React from 'react';
import classNames from 'classnames';

export const Skeleton = (props) => {
  return (
    <div className={classNames('w-full h-8 rounded bg-black/10 animate-pulse', props.className)} />
  );
};
