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
  [Platform.LINKEDIN]: 'creativeFullId',
  [Platform.TIKTOK]: Breakdown.AD_ID
};
