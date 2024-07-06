import linkedinIcon from '#/src/assets/platforms/linkedin.svg';
import metaLogo from '#/src/assets/platforms/meta.svg';
import tiktokLogo from '#/src/assets/platforms/tiktok.svg';
import youtubeIcon from '#/src/assets/platforms/youtube.svg';
import { Breakdown } from '#/src/types/Breakdown';

export enum Platform {
  ALL = 'ALL',
  META = 'META',
  TIKTOK = 'TIKTOK_ADS',
  LINKEDIN = 'LINKEDIN_ADS',
  YOUTUBE = 'YOUTUBE_ADS'
}

export const AD_ID_BY_PLATFORM = {
  [Platform.META]: Breakdown.AD_ID,
  [Platform.LINKEDIN]: 'creativeId',
  [Platform.TIKTOK]: Breakdown.AD_ID
};

export const PLATFORM_DECL = {
  [Platform.META]: {
    id: Platform.META,
    name: 'Meta',
    logo: metaLogo.src
  },
  [Platform.TIKTOK]: {
    id: Platform.TIKTOK,
    name: 'TikTok',
    logo: tiktokLogo.src
  },
  [Platform.LINKEDIN]: {
    id: Platform.LINKEDIN,
    name: 'LinkedIn',
    logo: linkedinIcon.src
  },
  [Platform.YOUTUBE]: {
    id: Platform.YOUTUBE,
    name: 'YouTube',
    logo: youtubeIcon.src
  }
};
