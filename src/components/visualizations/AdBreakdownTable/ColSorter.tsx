import { ArrowDownIcon, ArrowUpIcon, ArrowsUpDownIcon } from '@heroicons/react/20/solid';
import { SortDirection } from '@tanstack/react-table';
import React from 'react';
import { classNames } from '#/packages/ui';

const iconByDir = {
  asc: ArrowUpIcon,
  desc: ArrowDownIcon,
  nodir: ArrowsUpDownIcon
};

export const ColSorter: React.FC<{ sortDir?: SortDirection | false }> = (props) => {
  const Icon = iconByDir[props.sortDir || 'nodir'];

  return (
    <div
      className={classNames(
        'shrink-0',
        props.sortDir ? '' : 'transition-opacity opacity-0 group-hover:opacity-100'
      )}
    >
      <Icon className='w-4 h-4 inline-block' />
    </div>
  );
};
