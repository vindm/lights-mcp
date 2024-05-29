import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { motion } from 'framer-motion';
import React from 'react';
import { classNames } from '#/packages/ui';

interface EmptyChartProps extends React.ComponentProps<'div'> {
  title?: string;
  message?: string;
}

const EmptyChart: React.FC<EmptyChartProps> = (props) => {
  return (
    <motion.div
      className={classNames(
        'flex flex-col justify-center items-center h-full w-full gap-y-2 min-h-[inherit]',
        props.className
      )}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 30 }}
    >
      <ExclamationTriangleIcon className={'w-6 h-6 text-gray-400'} />
      <div className={'flex flex-col gap-y-1 justify-center items-center'}>
        <span className={'font-medium'}>{props.title}</span>
        <span className={'text-sm text-gray-500'}>{props.message}</span>
      </div>
    </motion.div>
  );
};

export const NoColumnsSelected: React.FC<EmptyChartProps> = (props) => (
  <EmptyChart
    {...props}
    title={'No metrics selected'}
    message={'Add metrics to analyze your ads performance'}
  />
);

export const NoRowsSelected: React.FC<EmptyChartProps> = (props) => (
  <EmptyChart
    {...props}
    title={'No rows selected'}
    message={'Select rows in the table below to analyze your ads performance'}
  />
);

export const FilteredOut: React.FC<EmptyChartProps> = (props) => (
  <EmptyChart
    {...props}
    title={'No ads found for your search'}
    message={'Try another search term'}
  />
);

export const Failed: React.FC<EmptyChartProps> = (props) => (
  <EmptyChart
    {...props}
    title={'Something went wrong'}
    message={"Please try to refresh the page. We're working on that problem."}
  />
);
