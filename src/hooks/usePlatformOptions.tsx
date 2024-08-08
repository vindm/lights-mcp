import { useMemo } from 'react';
import { Platform } from '#/src/constants/Platform';
import { usePlatforms } from '#/src/hooks/usePlatforms';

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
              imgSrc: item.logo,
              alpha: item.alpha,
              disabled: !item.enabled
            }
          );
        })
        .filter(Boolean),
    [platforms]
  );
};
