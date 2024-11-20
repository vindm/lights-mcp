import { ArrowPathIcon } from '@heroicons/react/24/outline';
import React, { useId } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { Progressbar, Skeleton, Tooltip } from '#/packages/ui';

export const DataSourceSyncing: React.FC<{
  importResult?: AdsAccount['importResult'];
}> = (props) => {
  const { importResult } = props;
  const percentage = Math.ceil((importResult?.percentage || 0) * 100);
  const id = useId();

  return (
    <>
      <div data-tooltip-id={id} className='w-full flex gap-3 items-center justify-start'>
        <ArrowPathIcon className={'w-4 h-4 text-dark-950 ml-0.5 animate-spin'} />

        <Skeleton active={!importResult}>
          <span className='text-xs font-normal text-dark-950'>Syncing</span>
        </Skeleton>
        <Skeleton className='flex-1' active={!importResult}>
          <Progressbar className='flex-1' percentage={percentage} />
        </Skeleton>
      </div>
      <Tooltip place={'left'} id={id} content={`Synced ${percentage}%`} />
    </>
  );
};
