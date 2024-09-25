import { Breakdown } from '#/src/types/Breakdown';

export const CREATIVE_MODEL_FIELDS = [
  Breakdown.CREATIVE_ID,
  Breakdown.CREATIVE,
  Breakdown.ASSET_TYPE,
  Breakdown.VIDEO_ASSET,
  Breakdown.DYNAMIC_VIDEO_ASSET,
  Breakdown.IMAGE_ASSET,
  Breakdown.DYNAMIC_IMAGE_ASSET,
  Breakdown.CALL_TO_ACTION_TYPE,
  Breakdown.HEADLINE,
  Breakdown.COPY
];

export const NOT_MEASURABLE_MODEL_FIELDS = [
  Breakdown.AD_NAME,
  Breakdown.ADSET_NAME,
  Breakdown.CAMPAIGN_NAME,
  Breakdown.LANDING_PAGE,
  Breakdown.FACEBOOK_PAGE_NAME,
  Breakdown.ASSET_TYPE,
  Breakdown.COPY,
  Breakdown.HEADLINE,
  'accountId',
  'adsetId',
  'campaignId',
  'facebookPageId',
  'thumbnailUrl',
  'largeThumbnailUrl',
  Breakdown.VIDEO_ASSET,
  Breakdown.IMAGE_ASSET,
  'dateStart',
  Breakdown.CALL_TO_ACTION_TYPE,
  'objectType',
  'countAdId',
  Breakdown.AD_ID
];
