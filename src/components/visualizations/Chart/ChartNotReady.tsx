import { motion } from 'framer-motion';
import React from 'react';
import { Progressbar } from '#/packages/ui';
import { DataSourceSyncingillustration } from '#/src/components/DataSources/DataSourceSyncingillustration';
export const ChartNotReady = React.memo<{
  percentage?: number;
  onReady: (isReady: boolean) => void;
}>((props) => {
  const { percentage, onReady } = props;
  const progressPercentage = Math.ceil((percentage || 0) * 100);

  return (
    <motion.div
      className={
        'relative w-full h-full flex flex-col justify-center items-center gap-8 min-h-[inherit]'
      }
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 30 }}
    >
      <ChartNotReadyAnimation key={'not-ready-animation'} onReady={onReady} />
      <div className={'flex flex-col items-center justify-center gap-1 text-center'}>
        <h1 className={'text-gray-750 text-lg font-medium text-center'}>
          Hang Tight — Magic in Progress!
        </h1>
        <p>We’re syncing your ad account. We'll email you when it's all set!</p>
      </div>
      <div className={'flex items-center gap-2'}>
        <span className={'text-xs text-gray-700'}>Imported {progressPercentage}%</span>
        <Progressbar className={'min-w-40'} percentage={progressPercentage} />
      </div>
    </motion.div>
  );
});

const ChartNotReadyAnimation: React.FC<{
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
