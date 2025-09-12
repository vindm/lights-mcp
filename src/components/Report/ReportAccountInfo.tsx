import { ExclamationCircleIcon } from '@heroicons/react/24/outline';
import React, { memo } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { Alert, AlertProps } from '#/packages/ui';
import { ReauthenticateButton } from '#/src/components/DataSources/DataSourceExpired';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';

export const ReportAccountSessionExpiredAlert: React.FC<
  Omit<AlertProps, 'children'> & {
    adAccount: AdsAccount;
  }
> = memo((props) => {
  const { adAccount, ...rest } = props;

  return (
    <Alert
      icon={ExclamationCircleIcon}
      color={'callout'}
      data-testid={'session-expired-alert'}
      {...rest}
    >
      <div className={'w-full flex flex-wrap gap-2 items-center justify-between'}>
        <p className={'text-sm'}>
          The <span className={'font-medium'}>{adAccount?.adsAccountName}</span> ad account has an
          expired session. Please reauthenticate to ensure you access the latest data.
        </p>
        <div className={'flex items-center gap-2'}>
          <ReauthenticateButton adAccountId={adAccount?.id} />
        </div>
      </div>
    </Alert>
  );
});

export const ReportAccountInfo: React.FC<{
  adsAccountIds?: AdsAccount['id'][];
}> = (props) => {
  const { adsAccountIds } = props;

  const accounts = useWorkspace()[0]?.adsAccount;
  const expiredAdAccount = accounts?.find(
    (acc) => adsAccountIds?.includes(acc.id) && acc.expiredSession
  );

  if (expiredAdAccount) {
    return (
      <div className={'mb-4'}>
        <ReportAccountSessionExpiredAlert adAccount={expiredAdAccount} />
      </div>
    );
  }

  return null;
};
