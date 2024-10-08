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
  size: 'xs' | 'sm' | 'md';
}>((props) => {
  const { percentage, size, onReady } = props;

  return (
    <motion.div
      className={
        'relative w-full h-full flex flex-col justify-center items-center gap-8 min-h-[inherit]'
      }
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 30 }}
      data-userflow-id={'chart-not-ready'}
    >
      {size === 'md' ? (
        <ChartNotReadyAnimation key={'not-ready-animation'} onReady={onReady} />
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
        size === 'xs' ? 'gap-2' : '',
        props.className
      )}
    >
      {size === 'md' ? (
        <div className={'flex flex-col items-center justify-center gap-1 text-center'}>
          <h1 className={'text-gray-750 text-lg font-medium text-center'}>
            Hang Tight — Magic in Progress!
          </h1>
          <p className={size === 'xs' ? 'text-[8px] leading-[10px] font-medium' : ''}>
            We’re syncing your ad account. We'll email you when it's all set!
          </p>
        </div>
      ) : null}
      <div className={classNames('flex items-center', size === 'xs' ? 'flex-col gap-1' : 'gap-2')}>
        <span
          className={classNames(
            'text-gray-700',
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
      width: 150
    }}
  />
);
