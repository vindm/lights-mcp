import Image from 'next/image';
import React from 'react';
import { usePlatformOptions } from '#/packages/ads-account/hooks/usePlatformOptions';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { Icon } from '#/packages/ui';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';

export const DimensionsListItemChannels: React.FC<{
  adAccountIds: AdsAccount['id'][];
}> = (props) => {
  const { adAccountIds } = props;
  const adAccounts = useWorkspace()[0]?.adsAccount;
  const platformOptions = usePlatformOptions();

  const selectedAdAccounts = Array.from(
    new Set(adAccountIds.map((id) => adAccounts?.find((acc) => acc.id === id)).filter(Boolean))
  ) as AdsAccount[];

  console.log({
    adAccountIds,
    adAccounts,
    selectedAdAccounts
  });

  return (
    <div className={'flex gap-2'}>
      {selectedAdAccounts.map((adAccount) => {
        const platform = adAccount.type;
        const config = platformOptions.find((config) => config?.value === platform);

        return config ? (
          <div key={adAccount.id} className={'flex items-center gap-x-2 truncate'}>
            <Icon key={platform} icon={config.imgSrc} iconProps={{ className: 'w-4 h-4' }} />
            <span className={'text-sm truncate hidden sm:block'}>{adAccount.adsAccountName}</span>
          </div>
        ) : null;
      })}
    </div>
  );
};
