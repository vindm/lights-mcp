import { useMemo } from 'react';
import { Platform, PlatformDeclaration } from '#/packages/ads-account/constants/Platform';
import { usePlatforms } from '#/packages/ads-account/hooks/usePlatforms';

export type PlatformOption = {
  value: Platform;
  label: string;
  imgSrc: PlatformDeclaration['element'];
  alpha: boolean;
  Icon: PlatformDeclaration['element'];
  disabled: boolean;
};

export const usePlatformOptions = (): PlatformOption[] => {
  const platforms = usePlatforms();

  return useMemo(
    () =>
      [Platform.META, Platform.TIKTOK, Platform.LINKEDIN, Platform.GOOGLE_ADS]
        .map((platform) => {
          const item = platforms.get(platform);
          if (!item) return null;

          return {
            value: item.id,
            label: item.name,
            imgSrc: item.element,
            alpha: item.alpha,
            Icon: item.element,
            disabled: !item.enabled
          };
        })
        .filter((item): item is PlatformOption => item !== null),
    [platforms]
  );
};
