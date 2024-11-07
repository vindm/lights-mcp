import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import React from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { Button, ButtonProps } from '#/packages/ui';
import { useAdsAccountReAuthMutation } from '#/packages/workspace/queries/useAdsAccountReAuthMutation';

export const DataSourceExpired: React.FC<{
  adAccount?: AdsAccount;
}> = ({ adAccount }) => {
  return (
    <div className='w-full flex gap-4 items-center justify-between relative'>
      <div className={'flex gap-2.5 items-center justify-start relative'}>
        <ExclamationTriangleIcon className={'w-5 h-5 text-callout-800 shrink-0'} />
        <span className={'text-xs text-callout-800 font-semibold'}>Session expired</span>
      </div>

      <ReauthenticateButton
        adAccountId={adAccount?.id}
        tip={{
          content: 'Your ad account have an expired session. Click to reconnect',
          place: 'bottom'
        }}
      />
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
      color={'secondary'}
      weight={'solid'}
      clickArea
      {...rest}
      onClick={() => reauthenticate.mutate(adAccountId)}
    >
      Re-authenticate
    </Button>
  );
};
