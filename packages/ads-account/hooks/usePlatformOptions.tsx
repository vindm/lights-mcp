import { useMemo } from 'react';
import { Platform } from '#/packages/ads-account/constants/Platform';
import { usePlatforms } from '#/packages/ads-account/hooks/usePlatforms';

export const usePlatformOptions = () => {
  const platforms = usePlatforms();

  return useMemo(
    () =>
      [Platform.META, Platform.TIKTOK, Platform.LINKEDIN, Platform.YOUTUBE]
        .map((platform) => {
          const item = platforms.get(platform);

          return (
            item && {
              value: item.id,
              label: item.name,
              imgSrc: item.element,
              alpha: item.alpha,
              Icon: item.element,
              disabled: !item.enabled
            }
          );
        })
        .filter(Boolean),
    [platforms]
  );
};
