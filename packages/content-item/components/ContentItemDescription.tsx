import React from 'react';
import { classNames } from '#/packages/ui';

export const ContentItemDescription = (props) => {
  return (
    <p
      className={classNames(
        'font-normal text-gray-700 text-xs line-clamp-2 max-w-full overflow-hidden leading-4',
        props.className
      )}
    >
      {props.children}
    </p>
  );
};
