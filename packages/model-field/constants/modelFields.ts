import { Breakdown } from '#/packages/model-field/types/Breakdown';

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

export const META_CREATIVE_MODEL_FIELDS = [
  Breakdown.AD_ID,
  Breakdown.AD_NAME,
  Breakdown.ADSET_ID,
  Breakdown.ADSET_NAME,
  Breakdown.CAMPAIGN_ID,
  Breakdown.CAMPAIGN_NAME,
  Breakdown.LANDING_PAGE,
  Breakdown.FACEBOOK_PAGE_ID,
  Breakdown.FACEBOOK_PAGE_NAME,
  Breakdown.AD_ACCOUNT_ID,
  Breakdown.AD_ACCOUNT_NAME,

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
  Breakdown.AD_ID,
  Breakdown.AD_NAME,
  Breakdown.ADSET_ID,
  Breakdown.ADSET_NAME,
  Breakdown.CREATIVE_ID,
  Breakdown.CREATIVE,
  Breakdown.CAMPAIGN_ID,
  Breakdown.CAMPAIGN_NAME,
  Breakdown.LANDING_PAGE,
  Breakdown.FACEBOOK_PAGE_ID,
  Breakdown.FACEBOOK_PAGE_NAME,
  Breakdown.AD_ACCOUNT_ID,
  Breakdown.AD_ACCOUNT_NAME,
  Breakdown.ASSET_TYPE,
  Breakdown.CALL_TO_ACTION_TYPE,
  Breakdown.HEADLINE,
  Breakdown.COPY,
  'thumbnailUrl',
  'largeThumbnailUrl',
  Breakdown.VIDEO_ASSET,
  Breakdown.IMAGE_ASSET,
  'dateStart',
  'objectType',
  'countAdId'
];

export const isMeasurableField = (propertyName: string) => {
  return !NOT_MEASURABLE_MODEL_FIELDS.includes(propertyName) && !propertyName.startsWith('ai');
};
