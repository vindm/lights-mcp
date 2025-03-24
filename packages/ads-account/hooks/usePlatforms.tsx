import { useFlag } from '@unleash/nextjs';
import { useMemo } from 'react';
import {
  PLATFORM_DECL,
  Platform,
  PlatformDeclaration
} from '#/packages/ads-account/constants/Platform';

export const usePlatforms = () => {
  const isLinkedInEnabled = useFlag('superads.connect.linkedin');
  const isTiktokEnabled = useFlag('superads.connect.tiktok');
  const isTiktokAlpha = useFlag('superads.connect.tiktok.alpha');
  const isLinkedInAlpha = useFlag('superads.connect.linkedin.alpha');
  const isYoutubeEnabled = useFlag('superads.connect.youtube');
  const isYoutubeAlpha = useFlag('superads.connect.youtube.alpha');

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
            enabled: isTiktokEnabled,
            alpha: isTiktokAlpha
          },
          {
            ...PLATFORM_DECL[Platform.LINKEDIN],
            enabled: isLinkedInEnabled,
            alpha: isLinkedInAlpha
          },
          {
            ...PLATFORM_DECL[Platform.GOOGLE_ADS],
            enabled: isYoutubeEnabled,
            alpha: isYoutubeAlpha
          }
        ].map((p) => [p.id, p])
      ) as Map<Platform, PlatformDeclaration>,
    [
      isTiktokEnabled,
      isTiktokAlpha,
      isLinkedInEnabled,
      isLinkedInAlpha,
      isYoutubeEnabled,
      isYoutubeAlpha
    ]
  );
};
