import { useFlag } from '@unleash/nextjs';
import { useMemo } from 'react';

import linkedinIcon from '#/src/assets/platforms/linkedin.svg';
import youtubeIcon from '#/src/assets/platforms/youtube.svg';
import { Platform } from '#/src/constants/Platform';

import metaLogo from '../assets/platforms/meta.svg';
import tiktokLogo from '../assets/platforms/tiktok.svg';

export const usePlatformOptions = () => {
  const isLinkedInEnabled = useFlag('superads.connect.linkedin');
  const isTiktokEnabled = useFlag('superads.connect.tiktok');

  return useMemo(
    () => [
      { label: 'Meta', imgSrc: metaLogo.src, value: Platform.META },
      {
        label: 'TikTok',
        imgSrc: tiktokLogo.src,
        value: Platform.TIKTOK,
        disabled: !isTiktokEnabled
      },
      {
        label: 'LinkedIn',
        value: Platform.LINKEDIN,
        imgSrc: linkedinIcon.src,
        disabled: !isLinkedInEnabled
      },
      {
        label: 'YouTube',
        value: Platform.YOUTUBE,
        imgSrc: youtubeIcon.src,
        disabled: true
      }
    ],
    [isLinkedInEnabled, isTiktokEnabled]
  );
};
