import { useMemo } from 'react';
import {
  PLATFORM_DECL,
  Platform,
  PlatformDeclaration
} from '#/packages/ads-account/constants/Platform';

export const usePlatforms = () => {
  return useMemo<Map<Platform, PlatformDeclaration>>(
    () =>
      new Map(
        [
          {
            ...PLATFORM_DECL[Platform.META],
            enabled: true,
            alpha: false
          },
          {
            ...PLATFORM_DECL[Platform.TIKTOK],
            enabled: true,
            alpha: false
          },
          {
            ...PLATFORM_DECL[Platform.LINKEDIN],
            enabled: true,
            alpha: false
          },
          {
            ...PLATFORM_DECL[Platform.GOOGLE_ADS],
            enabled: true,
            alpha: false
          }
        ].map((p) => [p.id, p])
      ) as Map<Platform, PlatformDeclaration>,
    []
  );
};
