import React from 'react';
import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';

export const NoMetricsSelected = () => (
  <div className={'flex flex-col justify-center items-center h-full w-full gap-y-2'}>
    <ExclamationTriangleIcon className={'w-6 h-6 text-gray-400'} />
    <div className={'flex flex-col gap-y-1 justify-center items-center'}>
      <span className={'font-medium'}>No metrics selected</span>
      <span className={'text-sm text-gray-500'}>
        Select metrics to analyze your ads performance
      </span>
    </div>
  </div>
);

export const NoRowsSelected = () => (
  <div className={'flex flex-col justify-center items-center h-full w-full gap-y-2'}>
    <ExclamationTriangleIcon className={'w-6 h-6 text-gray-400'} />
    <div className={'flex flex-col gap-y-1 justify-center items-center'}>
      <span className={'font-medium'}>No rows selected</span>
      <span className={'text-sm text-gray-500'}>Select rows to analyze your ads performance</span>
    </div>
  </div>
);
