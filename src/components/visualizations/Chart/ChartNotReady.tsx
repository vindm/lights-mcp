'use client';

import { ArrowPathIcon } from '@heroicons/react/20/solid';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import React, { memo } from 'react';
import { classNames } from '#/packages/ui';

const DataSourceSyncingillustration = dynamic(
  () => import('#/src/components/DataSources/DataSourceSyncingillustration')
);

export type ChartNotReadySize = 'xs' | 'sm' | 'md';

export const ChartNotReady = memo<{
  onReady: (isReady: boolean) => void;
  size: ChartNotReadySize;
}>(({ size, onReady }) => (
  <motion.div
    className={
      'relative w-full h-full flex flex-col justify-center items-center gap-4 min-h-[inherit] p-2'
    }
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: 30 }}
    data-userflow-id={'chart-not-ready'}
  >
    {size === 'md' || size === 'sm' ? (
      <ChartNotReadyAnimation key={'not-ready-animation'} onReady={onReady} size={size} />
    ) : null}
    <ChartNotReadyBody size={size} />
  </motion.div>
));

export const ChartNotReadyBody = memo<{
  size: ChartNotReadySize;
  className?: string;
}>(({ size, className }) => {
  return (
    <div
      className={classNames(
        'relative w-full flex flex-col justify-center items-center gap-6',
        size === 'sm' && 'gap-4',
        size === 'xs' && 'gap-2',
        className
      )}
    >
      {size === 'md' || size === 'sm' ? (
        <div className={'flex flex-col items-center justify-center gap-1 text-center'}>
          {size === 'md' ? (
            <>
              <h2 className={'font-medium text-base'}>
                We’re still syncing data for the selected account and date range
              </h2>

              <p className={'text-gray-600 text-sm'}>
                Please either choose a different account or date range, or check back later
              </p>
            </>
          ) : (
            <h2 className={'text-center text-gray-600 text-sm'}>Syncing data...</h2>
          )}
        </div>
      ) : (
        <div className={'flex flex-row items-center justify-center gap-1 text-center'}>
          <ArrowPathIcon className={'w-4 h-4 ml-0.5 animate-spin text-gray-600/45'} />
          <h2 className={'text-center text-sm text-gray-600/45'}>Syncing</h2>
        </div>
      )}
    </div>
  );
});

export const ChartNotReadyAnimation: React.FC<{
  size: ChartNotReadySize;
  onReady: (isReady: boolean) => void;
}> = (props) => (
  <DataSourceSyncingillustration
    key={'not-ready-animation'}
    loop
    autoplay
    onEvent={(event) => {
      if (event === 'load') {
        props.onReady(true);
      }
    }}
    style={{
      width: { xs: 75, sm: 100, md: 110 }[props.size]
    }}
  />
);
