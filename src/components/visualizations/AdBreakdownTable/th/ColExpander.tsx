import { ArrowRightIcon } from '@heroicons/react/20/solid';
import React from 'react';
import { Button, classNames } from '#/packages/ui';

export const ColExpander = (props) => {
  const { compared, setCompared, ...rest } = props;
  return (
    <Button
      color={'neutral'}
      weight={'ghost'}
      noBorder
      className={classNames(
        rest.className,
        'shrink-0 p-0 transition-none',
        compared
          ? 'opacity-50 w-fit m-1 -mr-0.5 p-1 rotate-180'
          : 'w-0 m-0 p-0 opacity-0 group-hover:opacity-50 group-hover:w-fit group-hover:m-1 group-hover:-mr-0.5 group-hover:p-1',
        'hover:!opacity-100'
      )}
      tip={{
        content: compared
          ? 'Close column'
          : 'Open the column to compare data from your selected period',
        positionStrategy: 'fixed'
      }}
      icon={ArrowRightIcon}
      onClick={() => setCompared(!compared)}
    />
  );
};
