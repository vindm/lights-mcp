import { ArrowPathIcon } from '@heroicons/react/24/outline';
import { useFlag } from '@unleash/nextjs';
import React, { useId } from 'react';
import {
  Button,
  RelativeTimeStamp,
  Skeleton,
  Tooltip,
  useRelativeTimeTooltipTimeStamp
} from '#/packages/ui';
import { AdsAccount } from '#/src/types/Workspace';

export const DataSourceSynced: React.FC<{
  adAccount?: AdsAccount;
  sync: (account: AdsAccount) => void;
}> = (props) => {
  const { adAccount, sync } = props;
  const lastSync = adAccount?.lastSync ? Number(`${adAccount?.lastSync}000`) : null;

  const id = useId();
  const { timestamp } = useRelativeTimeTooltipTimeStamp({
    time: lastSync
  });

  return (
    <Skeleton active={!adAccount}>
      <span data-tooltip-id={id} className='text-xs text-gray-500 font-medium'>
        Synced <RelativeTimeStamp time={lastSync} format={'helpers'} live suffix={'ago'} />
      </span>
      <Tooltip place={'left'} id={id} content={`Last sync ${timestamp}`} />
    </Skeleton>
  );
};
