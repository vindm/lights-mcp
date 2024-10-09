import { useFlag } from '@unleash/nextjs';
import { useMemo } from 'react';
import { PLATFORM_DECL, Platform } from '#/packages/ads-account/constants/Platform';

export const usePlatforms = () => {
  const isLinkedInEnabled = useFlag('superads.connect.linkedin');
  const isTiktokEnabled = useFlag('superads.connect.tiktok');
  const isTiktokAlpha = useFlag('superads.connect.tiktok.alpha');
  const isLinkedInAlpha = useFlag('superads.connect.linkedin.alpha');

  return useMemo(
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
            ...PLATFORM_DECL[Platform.YOUTUBE],
            enabled: false,
            alpha: false
          }
        ].map((p) => [p.id, p])
      ),
    [isLinkedInEnabled, isLinkedInAlpha, isTiktokEnabled, isTiktokAlpha]
  );
};
