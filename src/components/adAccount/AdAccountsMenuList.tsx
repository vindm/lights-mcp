import React from 'react';
import { ConnectAdAccountRequest } from '#/src/api/workspace';
import { usePlatformOptions } from '#/src/hooks/usePlatformOptions';

const AdAccountsMenuList: React.FC<{
  adAccounts: ConnectAdAccountRequest[];
}> = (props) => {
  const { adAccounts } = props;

  const platformOptions = usePlatformOptions();

  return (
    <div className={'p-4 space-y-4'}>
      {adAccounts?.map((adAccount) => {
        const platform = platformOptions.find((it) => it.value === adAccount?.type);

        return (
          <div
            key={adAccount.accountId}
            className={'flex items-center gap-x-2'}
            data-test-id={`connected-acc-${adAccount.accountId}`}
          >
            <div>
              <img className='w-4 h-4 mr-0.5' src={platform?.imgSrc} />
            </div>
            <div className={'flex flex-1 truncate'}>
              <span className={'text-sm truncate'}>{adAccount.name}</span>
            </div>
            <span className={'text-xs text-gray-500'}>{adAccount.accountId}</span>
            {/*<CheckCircleIcon className={'ml-2 w-4 h-4 text-gray-500'} />*/}
          </div>
        );
      })}
    </div>
  );
};
