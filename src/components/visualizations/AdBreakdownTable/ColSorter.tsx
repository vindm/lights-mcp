import React from 'react';
import { SortDirection } from '@tanstack/react-table';
import classNames from '#/src/utils/classNames';
import { ArrowSmallDownIcon, ArrowSmallUpIcon } from '@heroicons/react/20/solid';

export const ColSorter: React.FC<{ sortDir?: SortDirection | false }> = (props) => (
  <div className={classNames('shrink-0')}>
    {{
      asc: <ArrowSmallUpIcon className='w-5 h-5 inline-block' />,
      desc: <ArrowSmallDownIcon className='w-5 h-5 inline-block' />
    }[props.sortDir as string] ?? null}
  </div>
);
