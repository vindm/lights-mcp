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

export const AdAccountSynced: React.FC<{
  adAccount?: AdsAccount;
  sync: (account: AdsAccount) => void;
}> = (props) => {
  const { adAccount, sync } = props;
  const lastSync = adAccount?.lastSync ? Number(`${adAccount?.lastSync}000`) : null;

  const id = useId();
  const { timestamp } = useRelativeTimeTooltipTimeStamp({
    time: lastSync
  });

  const isAdmin = useFlag('superads.is-admin');

  return (
    <div className='w-full flex gap-3 items-center justify-start'>
      <Skeleton active={!adAccount}>
        <div
          data-tooltip-id={id}
          className={'flex flex-1 gap-3 items-center justify-start relative py-4'}
        >
          <ArrowPathIcon className={'w-4 h-4 text-gray-500'} />
          <span className='text-xs text-gray-500 font-medium'>
            Last sync <RelativeTimeStamp time={lastSync} format={'helpers'} live suffix={'ago'} />
          </span>
        </div>
        <Tooltip place={'left'} id={id} content={`Last sync ${timestamp}`} />
      </Skeleton>
      {isAdmin ? (
        <Button color={'tertiary'} onClick={() => adAccount && sync(adAccount)}>
          Sync now
        </Button>
      ) : null}
    </div>
  );
};
