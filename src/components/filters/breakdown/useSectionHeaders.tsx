import React, { useCallback, useMemo } from 'react';
import { Platform } from '#/packages/ads-account/constants/Platform';
import { usePlatforms } from '#/packages/ads-account/hooks/usePlatforms';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { MenuSectionHeaderProps } from '#/packages/ui';
import { BreakdownMenuSectionHeaderComponent } from '#/src/components/filters/breakdown/BreakdownMenuSectionHeaderComponent';

export const useSectionHeaders = (props: {
  adsAccounts?: AdsAccount[];
  onOpenChange: (isOpen: boolean) => void;
}) => {
  const { adsAccounts, onOpenChange } = props;

  const platforms = usePlatforms();
  const adsAccountPlatform = adsAccounts?.[0]?.type;
  const platform = adsAccountPlatform && platforms.get(adsAccountPlatform);

  const usedPlatforms = useMemo<Platform[]>(
    () =>
      Array.from(new Set(adsAccounts?.map((acc) => acc.type as Platform) || [])).filter(
        Boolean
      ) as Platform[],
    [adsAccounts]
  );

  const MenuSectionHeaderComponent = useCallback(
    (menuSectionHeaderComponentProps: MenuSectionHeaderProps) => (
      <BreakdownMenuSectionHeaderComponent
        {...menuSectionHeaderComponentProps}
        adsAccounts={adsAccounts}
        platform={platform}
        platforms={platforms}
        usedPlatforms={usedPlatforms}
        onOpenChange={onOpenChange}
      />
    ),
    [platform, platforms, usedPlatforms, onOpenChange, adsAccounts]
  );

  return {
    MenuSectionHeaderComponent,
    platform,
    platforms,
    usedPlatforms
  };
};
