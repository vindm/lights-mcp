import linkedinIcon from '#/packages/ads-account/assets/linkedin.svg';
import metaLogo from '#/packages/ads-account/assets/meta.svg';
import tiktokLogo from '#/packages/ads-account/assets/tiktok.svg';
import youtubeIcon from '#/packages/ads-account/assets/youtube.svg';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { LinkedInLogo } from '#/packages/ui/src/icons/LinkedInLogo';
import { MetaLogo } from '#/packages/ui/src/icons/MetaLogo';
import { TikTokLogo } from '#/packages/ui/src/icons/TikTokLogo';
import { YouTubeLogo } from '#/packages/ui/src/icons/YouTubeLogo';

export enum Platform {
  ALL = 'ALL',
  META = 'META',
  TIKTOK = 'TIKTOK_ADS',
  LINKEDIN = 'LINKEDIN_ADS',
  GOOGLE_ADS = 'GOOGLE_ADS'
}

export const AD_ID_BY_PLATFORM = {
  [Platform.META]: Breakdown.AD_ID,
  [Platform.LINKEDIN]: Breakdown.CREATIVE_ID,
  [Platform.TIKTOK]: Breakdown.AD_ID,
  [Platform.ALL]: undefined,
  [Platform.GOOGLE_ADS]: Breakdown.AD_ID
};

export type PlatformDeclaration = {
  id: Platform;
  name: string;
  alternativeName?: string;
  logo: string;
  element: React.ComponentType;
  enabled?: boolean;
  alpha?: boolean;
};

export const PLATFORM_DECL: Record<Platform, PlatformDeclaration | undefined> = {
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
    logo: tiktokLogo.src,
    element: TikTokLogo
  },
  TIKTOK: {
    id: Platform.TIKTOK,
    name: 'TikTok',
    logo: tiktokLogo.src,
    element: TikTokLogo
  },
  LINKEDIN: {
    id: Platform.LINKEDIN,
    name: 'LinkedIn',
    logo: linkedinIcon.src,
    element: LinkedInLogo
  },
  [Platform.LINKEDIN]: {
    id: Platform.LINKEDIN,
    name: 'LinkedIn',
    logo: linkedinIcon.src,
    element: LinkedInLogo
  },
  [Platform.GOOGLE_ADS]: {
    id: Platform.GOOGLE_ADS,
    name: 'YouTube',
    logo: youtubeIcon.src,
    element: YouTubeLogo
  },
  [Platform.ALL]: undefined
};
