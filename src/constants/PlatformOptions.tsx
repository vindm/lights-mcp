import metaLogo from '../assets/platforms/meta.svg';
import tiktokLogo from '../assets/platforms/tiktok.svg';
import linkedinIcon from '#/src/assets/platforms/linkedin.svg';
import youtubeIcon from '#/src/assets/platforms/youtube.svg';
import { Platform } from '#/src/constants/Platform';

export const platformOptions = [
  { label: 'Meta', imgSrc: metaLogo.src, value: Platform.META },
  { label: 'Tiktok', imgSrc: tiktokLogo.src, value: Platform.TIKTOK, disabled: true },
  {
    label: 'LinkedIn',
    value: Platform.LINKEDIN,
    imgSrc: linkedinIcon.src,
    disabled: true
  },
  {
    label: 'YouTube',
    value: Platform.YOUTUBE,
    imgSrc: youtubeIcon.src,
    disabled: true
  }
];
