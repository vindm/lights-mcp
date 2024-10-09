import React, { useId } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import {
  RelativeTimeStamp,
  Skeleton,
  Tooltip,
  useRelativeTimeTooltipTimeStamp
} from '#/packages/ui';

export const DataSourceConnectedAt: React.FC<{
  adAccount?: AdsAccount;
}> = (props) => {
  const { adAccount } = props;
  const time = adAccount?.createdAt ? Number(`${adAccount?.createdAt}000`) : null;

  const id = useId();
  const { timestamp } = useRelativeTimeTooltipTimeStamp({
    time
  });

  return (
    <Skeleton active={!adAccount}>
      <div
        data-tooltip-id={id}
        className={'flex flex-1 gap-3 items-center justify-start relative truncate'}
      >
        <span className='text-xs font-medium text-gray-800 truncate'>
          Connected <RelativeTimeStamp time={time} format={'helpers'} live suffix={'ago'} />
        </span>
      </div>
      <Tooltip place={'left'} id={id} content={`Connected ${timestamp}`} />
    </Skeleton>
  );
};
