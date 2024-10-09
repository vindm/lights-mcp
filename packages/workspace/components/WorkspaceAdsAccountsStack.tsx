import Image from 'next/image';
import React from 'react';
import { usePlatformOptions } from '#/packages/ads-account/hooks/usePlatformOptions';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { Skeleton, classNames } from '#/packages/ui';
import { Avatar } from '#/packages/ui/src/components/Avatar/AvatarInitials';
import { AvatarStack } from '#/packages/ui/src/components/Avatar/AvatarStack';
import { Workspace } from '#/packages/workspace/types/Workspace';

export const WorkspaceAdsAccountsStack: React.FC<{ workspace?: Workspace; isLoading: boolean }> = (
  props
) => {
  const { workspace, isLoading } = props;
  const platformOptions = usePlatformOptions();

  const firstPlatformAdsAccounts = platformOptions
    .map((platform) => {
      const account = workspace?.adsAccount.find(
        (addsAccount) => addsAccount.type === platform.value
      );

      return account
        ? {
            ...account,
            platform
          }
        : null;
    })
    .filter(Boolean)
    .reverse() as (AdsAccount & { platform: { imgSrc: string } })[];

  if (!isLoading && firstPlatformAdsAccounts.length === 1 && workspace?.adsAccount?.length === 1) {
    const adsAccount = firstPlatformAdsAccounts[0];
    return (
      <div className={'flex gap-2 sm:gap-1.5 items-center truncate'}>
        <Avatar size={'lg'} defaultColor={'bg-neutral-1'}>
          <Image
            key={adsAccount.id}
            src={adsAccount.platform.imgSrc}
            height={20}
            width={20}
            alt={'Platform logo'}
          />
        </Avatar>
        <span className={'text-sm font-medium truncate text-gray-900'}>
          {adsAccount?.adsAccountName}
        </span>
      </div>
    );
  }

  if (!isLoading && firstPlatformAdsAccounts.length === 0) {
    return <span className={'text-xs text-gray-600 italic'}>No ad accounts</span>;
  }

  return (
    <AvatarStack
      size={'lg'}
      total={isLoading ? undefined : workspace?.adsAccount?.length}
      limit={isLoading ? 3 : firstPlatformAdsAccounts.length}
    >
      {isLoading
        ? new Array(3)
            .fill(0)
            .map((i) => (
              <Skeleton
                key={i}
                size={'lg'}
                wFull
                hFull
                active
                className={'rounded-full bg-gray-300'}
              />
            ))
        : firstPlatformAdsAccounts.map((adsAccount) => (
            <Image
              key={adsAccount.id}
              src={adsAccount.platform.imgSrc}
              height={20}
              width={20}
              alt={'Platform logo'}
            />
          ))}
    </AvatarStack>
  );
};
