import linkedinIcon from '#/src/assets/platforms/linkedin.svg';
import metaLogo from '#/src/assets/platforms/meta.svg';
import tiktokLogo from '#/src/assets/platforms/tiktok.svg';
import youtubeIcon from '#/src/assets/platforms/youtube.svg';
import { LinkedInLogo } from '#/src/components/icons/LinkedInLogo';
import { MetaLogo } from '#/src/components/icons/MetaLogo';
import { TikTokLogo } from '#/src/components/icons/TikTokLogo';
import { YouTubeLogo } from '#/src/components/icons/YouTubeLogo';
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
  [Platform.LINKEDIN]: Breakdown.CREATIVE_ID,
  [Platform.TIKTOK]: Breakdown.AD_ID,
  [Platform.ALL]: undefined,
  [Platform.YOUTUBE]: undefined
};

export const PLATFORM_DECL = {
  [Platform.META]: {
    id: Platform.META,
    name: 'Meta',
    alternativeName: 'Facebook',
    logo: metaLogo.src,
    element: MetaLogo
  },
  [Platform.TIKTOK]: {
    id: Platform.TIKTOK,
    name: 'TikTok',
    alternativeName: undefined,
    logo: tiktokLogo.src,
    element: TikTokLogo
  },
  [Platform.LINKEDIN]: {
    id: Platform.LINKEDIN,
    name: 'LinkedIn',
    alternativeName: undefined,
    logo: linkedinIcon.src,
    element: LinkedInLogo
  },
  [Platform.YOUTUBE]: {
    id: Platform.YOUTUBE,
    name: 'YouTube',
    alternativeName: undefined,
    logo: youtubeIcon.src,
    element: YouTubeLogo
  },
  [Platform.ALL]: undefined
};
