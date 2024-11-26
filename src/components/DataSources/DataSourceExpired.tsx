import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import React from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { Button, ButtonProps } from '#/packages/ui';
import { useAdsAccountReAuthMutation } from '#/packages/workspace/queries/useAdsAccountReAuthMutation';

export const DataSourceExpired: React.FC<{
  adAccount?: AdsAccount;
}> = () => {
  return (
    <div className='w-full flex gap-4 items-center justify-between relative'>
      <div className={'flex gap-2.5 items-center justify-start relative'}>
        <ExclamationTriangleIcon className={'w-5 h-5  shrink-0'} />
        <span className={'text-xs  font-medium'}>
          Session has expired. Please reconnect the account.
        </span>
      </div>
    </div>
  );
};

export const ReauthenticateButton: React.FC<
  ButtonProps & {
    adAccountId?: AdsAccount['id'];
  }
> = (props) => {
  const { adAccountId, ...rest } = props;
  const reauthenticate = useAdsAccountReAuthMutation();

  return (
    <Button
      color={'default'}
      weight={'outline'}
      clickArea
      {...rest}
      onClick={() => reauthenticate.mutate(adAccountId)}
    >
      Reconnect account
    </Button>
  );
};
