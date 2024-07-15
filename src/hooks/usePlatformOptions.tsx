import { useFlag } from '@unleash/nextjs';
import { useMemo } from 'react';

import linkedinIcon from '#/src/assets/platforms/linkedin.svg';
import youtubeIcon from '#/src/assets/platforms/youtube.svg';
import { Platform } from '#/src/constants/Platform';

import metaLogo from '../assets/platforms/meta.svg';
import tiktokLogo from '../assets/platforms/tiktok.svg';
import { LinkedInLogo } from '../components/icons/LinkedInLogo';
import { MetaLogo } from '../components/icons/MetaLogo';
import { TikTokLogo } from '../components/icons/TikTokLogo';
import { YouTubeLogo } from '../components/icons/YouTubeLogo';

export const usePlatformOptions = () => {
  const isLinkedInEnabled = useFlag('superads.connect.linkedin');
  const isTiktokEnabled = useFlag('superads.connect.tiktok');
  const isTiktokAlpha = useFlag('superads.connect.tiktok.alpha');
  const isLinkedInAlpha = useFlag('superads.connect.linkedin.alpha');

  return useMemo(
    () => [
      { label: 'Meta', imgSrc: metaLogo.src, element: MetaLogo, value: Platform.META },
      {
        label: 'TikTok',
        imgSrc: tiktokLogo.src,
        element: TikTokLogo,
        value: Platform.TIKTOK,
        disabled: !isTiktokEnabled,
        alpha: isTiktokAlpha
      },
      {
        label: 'LinkedIn',
        value: Platform.LINKEDIN,
        imgSrc: linkedinIcon.src,
        element: LinkedInLogo,
        disabled: !isLinkedInEnabled,
        alpha: isLinkedInAlpha
      },
      {
        label: 'YouTube',
        value: Platform.YOUTUBE,
        element: YouTubeLogo,
        imgSrc: youtubeIcon.src,
        disabled: true
      }
    ],
    [isLinkedInAlpha, isLinkedInEnabled, isTiktokAlpha, isTiktokEnabled]
  );
};
