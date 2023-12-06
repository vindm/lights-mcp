import metaLogo from '../assets/platforms/meta.svg';
import tiktokLogo from '../assets/platforms/tiktok.svg';
import linkedinIcon from '#/src/assets/platforms/linkedin.svg';
import youtubeIcon from '#/src/assets/platforms/youtube.svg';

export const platformOptions = [
  { label: 'Meta', imgSrc: metaLogo.src, value: 'META' },
  { label: 'Tiktok', imgSrc: tiktokLogo.src, value: 'TIKTOK', disabled: true },
  {
    label: 'LinkedIn',
    value: 'LINKEDIN',
    imgSrc: linkedinIcon.src,
    disabled: true
  },
  {
    label: 'YouTube',
    value: 'YOUTUBE',
    imgSrc: youtubeIcon.src,
    disabled: true
  }
];
