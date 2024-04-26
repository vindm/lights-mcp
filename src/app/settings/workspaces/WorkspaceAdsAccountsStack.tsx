import React from 'react';
import { classNames } from '#/packages/ui';
import { Avatar } from '#/packages/ui/src/components/Avatar/AvatarInitials';
import { usePlatformOptions } from '#/src/hooks/usePlatformOptions';

export const WorkspaceAdsAccountsStack = (props) => {
  const { workspace } = props;
  const platformOptions = usePlatformOptions();

  const firstPlatformAdsAccounts = platformOptions
    .map((platform) => {
      const acc = workspace.adsAccount.find((addsAccount) => addsAccount.type === platform.value);

      return acc
        ? {
            ...acc,
            platform
          }
        : null;
    })
    .filter(Boolean);

  return (
    <span className={'text-sm text-gray-700 font-medium'}>
      <div className={'relative flex'}>
        {firstPlatformAdsAccounts.map((adsAccount) => {
          return adsAccount ? (
            <Avatar
              size={'lg'}
              key={adsAccount.id}
              className={'-ml-1 bg-white border rounded-full bg-neutral-1'}
            >
              <img src={adsAccount.platform.imgSrc} width={16} />
            </Avatar>
          ) : null;
        })}
        {workspace.adsAccount?.length - firstPlatformAdsAccounts.length > 0 ? (
          <Avatar
            size={'lg'}
            className={classNames('bg-white relative z-10 border border-grey-200 -ml-1')}
          >
            <span className={'text-[9px] font-medium'}>
              +{Math.min(99, workspace.adsAccount.length - firstPlatformAdsAccounts.length)}
            </span>
          </Avatar>
        ) : null}
      </div>
    </span>
  );
};
