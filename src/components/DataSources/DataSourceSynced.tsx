import { CheckCircleIcon } from '@heroicons/react/24/outline';
import React, { useId } from 'react';
import {
  RelativeTimeStamp,
  Skeleton,
  Tooltip,
  useRelativeTimeTooltipTimeStamp
} from '#/packages/ui';
import { AdsAccount } from '#/src/types/AdsAccount';

export const DataSourceSynced: React.FC<{
  adAccount?: AdsAccount;
}> = (props) => {
  const { adAccount } = props;
  const lastSync = adAccount?.lastSync ? Number(`${adAccount?.lastSync}000`) : null;

  const id = useId();
  const { timestamp } = useRelativeTimeTooltipTimeStamp({
    time: lastSync
  });

  return (
    <Skeleton active={!adAccount}>
      <div
        data-tooltip-id={id}
        className={'flex flex-1 gap-2.5 items-center justify-start relative max-md:mx-1'}
      >
        <CheckCircleIcon className={'w-5 h-5 text-accent-7'} />
        <span className='text-xs font-medium text-gray-800'>
          Synced <RelativeTimeStamp time={lastSync} format={'helpers'} live suffix={'ago'} />
        </span>
      </div>
      <Tooltip place={'left'} id={id} content={`Last sync ${timestamp}`} />
    </Skeleton>
  );
};
