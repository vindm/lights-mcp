import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import React from 'react';
import { classNames } from '#/packages/ui';

export const NoMetricsSelected = (props) => (
  <div
    className={classNames(
      'flex flex-col justify-center items-center h-full w-full gap-y-2 min-h-[inherit]',
      props.className
    )}
  >
    <ExclamationTriangleIcon className={'w-6 h-6 text-gray-400'} />
    <div className={'flex flex-col gap-y-1 justify-center items-center'}>
      <span className={'font-medium'}>No metrics selected</span>
      <span className={'text-sm text-gray-500'}>
        Select metrics to analyze your ads performance
      </span>
    </div>
  </div>
);

export const NoRowsSelected = (props) => (
  <div
    className={classNames(
      'flex flex-col justify-center items-center h-full w-full gap-y-2 min-h-[inherit]',
      props.className
    )}
  >
    <ExclamationTriangleIcon className={'w-6 h-6 text-gray-400'} />
    <div className={'flex flex-col gap-y-1 justify-center items-center'}>
      <span className={'font-medium'}>No rows selected</span>
      <span className={'text-sm text-gray-500'}>Select rows to analyze your ads performance</span>
    </div>
  </div>
);

export const Failed = (props) => (
  <div
    className={classNames(
      'flex flex-col justify-center items-center h-full w-full gap-y-2 min-h-[inherit]',
      props.className
    )}
  >
    <ExclamationTriangleIcon className={'w-6 h-6 text-gray-400'} />
    <div className={'flex flex-col gap-y-1 justify-center items-center'}>
      <span className={'font-medium'}>Something went wrong</span>
      <span className={'text-sm text-gray-500'}>Please try again later</span>
    </div>
  </div>
);
