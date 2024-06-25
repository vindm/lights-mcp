import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { useMutation } from '@tanstack/react-query';
import React from 'react';
import { Button, ButtonProps } from '#/packages/ui';
import { reauthenticateAdAccount } from '#/src/api/workspace';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { useAdsAccountReAuthMutation } from '#/src/queries/useAdAccountsQuery';
import { AdsAccount } from '#/src/types/AdsAccount';
import { Workspace } from '#/src/types/Workspace';
import { fbLogin } from '#/src/utils/loginToFacebook';

export const DataSourceExpired: React.FC<{
  adAccount?: AdsAccount;
}> = (props) => {
  const { adAccount, ...rest } = props;

  return (
    <div className='w-full flex gap-4 items-center justify-between relative'>
      {/*<Badge color={'callout'}>*/}
      <div className={'flex gap-2.5 items-center justify-start relative p-2.5'}>
        <ExclamationTriangleIcon className={'w-5 h-5 text-callout-8 shrink-0'} />
        <span className={'text-xs text-callout-8 font-semibold'}>Session expired</span>
      </div>

      <ReauthenticateButton
        adAccountId={adAccount.id}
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
    adAccountId: AdsAccount['id'];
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
