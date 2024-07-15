import { ArrowDownIcon, ArrowUpIcon, ArrowsUpDownIcon } from '@heroicons/react/20/solid';
import { SortDirection } from '@tanstack/react-table';
import React from 'react';
import { Button, classNames } from '#/packages/ui';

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

export const ColSorter: React.FC<{ sortDir?: SortDirection | false }> = (props) => {
  const Icon = iconByDir[props.sortDir || 'nodir'];

  return (
    <Button
      className={classNames(
        'shrink-0 p-0 transition-opacity',
        props.sortDir ? 'opacity-50' : 'opacity-0 group-hover:opacity-50 ',
        'hover:!opacity-100'
      )}
      tip={{ content: 'Sort', positionStrategy: 'fixed' }}
      icon={Icon}
      onClick={props.onClick}
    />
  );
};
