import { ArrowDownIcon, ArrowUpIcon, ArrowsUpDownIcon } from '@heroicons/react/20/solid';
import { SortDirection } from '@tanstack/react-table';
import React from 'react';
import { Button, ButtonProps, classNames } from '#/packages/ui';

const iconByDir = {
  asc: ArrowUpIcon,
  desc: ArrowDownIcon,
  nodir: ArrowsUpDownIcon
};
const tipByDir = {
  asc: 'Sorted in ascending order',
  desc: 'Sorted in descending order',
  nodir: 'Not sorted'
};

export const ColSorter: React.FC<ButtonProps & { sortDir?: SortDirection | false }> = (props) => {
  const { sortDir, ...rest } = props;

  const Icon = iconByDir[sortDir || 'nodir'];

  return (
    <Button
      className={classNames(
        rest.className,
        'shrink-0 p-0 transition-all',
        sortDir ? 'opacity-50' : 'w-0 opacity-0 group-hover:opacity-50 group-hover:w-fit ',
        'hover:!opacity-100'
      )}
      tip={{ content: 'Sort', positionStrategy: 'fixed' }}
      icon={Icon}
      {...rest}
    />
  );
};
