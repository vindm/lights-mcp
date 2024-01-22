import { Breakdown } from '#/src/types/Breakdown';

export const DIMENSION_MODEL_FIELDS = [
  Breakdown.AD_NAME,
  Breakdown.ADSET_NAME,
  Breakdown.CAMPAIGN_NAME,
  Breakdown.LANDING_PAGE,
  Breakdown.FACEBOOK_PAGE_NAME,
  Breakdown.ASSET_TYPE,
  Breakdown.COPY,
  Breakdown.HEADLINE
];

export const NOT_MEASURABLE_MODEL_FIELDS = [
  ...DIMENSION_MODEL_FIELDS,
  'accountId',
  'adsetId',
  'campaignId',
  'facebookPageId',
  'thumbnailUrl',
  'largeThumbnailUrl',
  'videoAsset',
  'imageAsset',
  'dateStart',
  'callToActionType',
  'objectType',
  'countAdId',
  Breakdown.AD_ID
];
