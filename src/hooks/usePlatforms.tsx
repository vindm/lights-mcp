import { useFlag } from '@unleash/nextjs';
import { useMemo } from 'react';
import { PLATFORM_DECL, Platform } from '#/src/constants/Platform';

export const usePlatforms = () => {
  const isLinkedInEnabled = useFlag('superads.connect.linkedin');
  const isTiktokEnabled = useFlag('superads.connect.tiktok');

  return useMemo(
    () =>
      new Map(
        [
          {
            ...PLATFORM_DECL[Platform.META],
            enabled: true
          },
          {
            ...PLATFORM_DECL[Platform.TIKTOK],
            enabled: isTiktokEnabled
          },
          {
            ...PLATFORM_DECL[Platform.LINKEDIN],
            enabled: isLinkedInEnabled
          },
          {
            ...PLATFORM_DECL[Platform.YOUTUBE],
            enabled: false
          }
        ].map((p) => [p.id, p])
      ),
    [isLinkedInEnabled, isTiktokEnabled]
  );
};
