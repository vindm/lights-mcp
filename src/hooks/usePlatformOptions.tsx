import { useFlag } from '@unleash/nextjs';
import { useMemo } from 'react';

import linkedinIcon from '#/src/assets/platforms/linkedin.svg';
import youtubeIcon from '#/src/assets/platforms/youtube.svg';
import { Platform } from '#/src/constants/Platform';

import metaLogo from '../assets/platforms/meta.svg';
import tiktokLogo from '../assets/platforms/tiktok.svg';
import { MetaLogo } from '../components/icons/MetaLogo';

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
        value: Platform.TIKTOK,
        disabled: !isTiktokEnabled,
        alpha: isTiktokAlpha
      },
      {
        label: 'LinkedIn',
        value: Platform.LINKEDIN,
        imgSrc: linkedinIcon.src,
        disabled: !isLinkedInEnabled,
        alpha: isLinkedInAlpha
      },
      {
        label: 'YouTube',
        value: Platform.YOUTUBE,
        imgSrc: youtubeIcon.src,
        disabled: true
      }
    ],
    [isLinkedInAlpha, isLinkedInEnabled, isTiktokAlpha, isTiktokEnabled]
  );
};
