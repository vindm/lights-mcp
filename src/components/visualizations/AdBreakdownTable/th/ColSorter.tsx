import { ArrowDownIcon, ArrowUpIcon, ArrowsUpDownIcon } from '@heroicons/react/20/solid';
import { SortDirection } from '@tanstack/react-table';
import React from 'react';
import { Button, ButtonProps, classNames } from '#/packages/ui';

const iconByDir = {
  asc: ArrowUpIcon,
  desc: ArrowDownIcon,
  nodir: ArrowsUpDownIcon
};
export const sortTipByDir = {
  asc: 'Sorted in ascending order',
  desc: 'Sorted in descending order',
  nodir: 'Not sorted'
};

export const ColSorter: React.FC<ButtonProps & { sortDir?: SortDirection | false }> = React.memo(
  (props) => {
    const { sortDir, className, ...rest } = props;

    const Icon = iconByDir[sortDir || 'nodir'];

    return (
      <Button
        key={(sortDir || 'nodir') + '_sort'}
        color={'neutral'}
        weight={'ghost'}
        noBorder
        className={classNames(
          'shrink-0 p-0 transition-none text-gray-600',
          sortDir
            ? 'w-fit m-1 -mr-0.5 p-1'
            : 'w-0 m-0 p-0 opacity-0 group-hover:opacity-100 group-hover:w-fit group-hover:m-1 group-hover:-mr-0.5 group-hover:p-1',
          'hover:!opacity-100',
          className
        )}
        tip={{ content: sortTipByDir?.[sortDir || 'nodir'], positionStrategy: 'fixed' }}
        icon={Icon}
        {...rest}
      />
    );
  }
);
