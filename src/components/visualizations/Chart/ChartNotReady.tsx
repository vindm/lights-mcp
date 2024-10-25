'use client';

import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import React from 'react';
import { Progressbar, classNames } from '#/packages/ui';

const DataSourceSyncingillustration = dynamic(
  () => import('#/src/components/DataSources/DataSourceSyncingillustration')
);

export const ChartNotReady = React.memo<{
  percentage?: number;
  onReady: (isReady: boolean) => void;
  size: 'xs' | 'sm' | 'md' | 'lg';
}>((props) => {
  const { percentage, size, onReady } = props;

  return (
    <motion.div
      className={
        'relative w-full h-full flex flex-col justify-center items-center gap-8 min-h-[inherit] p-2'
      }
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 30 }}
      data-userflow-id={'chart-not-ready'}
    >
      {size === 'md' || size === 'sm' ? (
        <ChartNotReadyAnimation key={'not-ready-animation'} onReady={onReady} size={size} />
      ) : null}
      <ChartNotReadyBody percentage={percentage} size={size} />
    </motion.div>
  );
});
export const ChartNotReadyBody = React.memo<{
  percentage?: number;
}>((props) => {
  const { percentage, size } = props;
  const progressPercentage = Math.ceil((percentage || 0) * 100);

  return (
    <div
      className={classNames(
        'relative w-full flex flex-col justify-center items-center gap-8',
        size === 'sm' ? 'gap-4' : size === 'xs' ? 'gap-2' : '',
        props.className
      )}
    >
      {size === 'md' || size === 'sm' ? (
        <div className={'flex flex-col items-center justify-center gap-1 text-center'}>
          {size === 'md' ? (
            <h1
              className={classNames(
                'text-gray-750 font-medium text-center',
                size === 'sm' ? 'text-sm' : 'text-md'
              )}
            >
              Hang Tight — Magic in Progress!
            </h1>
          ) : null}
          <p
            className={classNames(
              'leading-[10px] font-medium',
              size === 'sm' ? 'text-xs' : 'text-md'
            )}
          >
            We’re syncing your ad account.{' '}
            {size === 'md' ? `We'll email you when it's all set!` : null}
          </p>
        </div>
      ) : null}
      <div
        className={classNames(
          'flex items-center flex-wrap',
          size === 'xs' || size === 'sm' ? 'flex-col gap-1' : 'gap-2'
        )}
      >
        <span
          className={classNames(
            'text-gray-700 text-center',
            size === 'xs' ? 'text-[10px] font-normal' : 'text-xs'
          )}
        >
          Imported {progressPercentage}%
        </span>
        <Progressbar
          className={size === 'xs' ? 'w-full h-1' : 'min-w-40'}
          percentage={progressPercentage}
        />
      </div>
    </div>
  );
});

export const ChartNotReadyAnimation: React.FC<{
  size;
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
      width: { xs: 75, sm: 100, md: 150 }[props.size]
    }}
  />
);
