import { Breakdown } from '#/packages/model-field/types/Breakdown';

export type AdCreative = {
  adId: Breakdown.AD_ID;
  adName: Breakdown.AD_NAME;
  assetType: AdCreativeAssetType;
  body: string;
  title: string;
  cta: string;
  ctaUrl?: string;
  thumbnailUrl: string;
  largeThumbnailUrl?: string;
  [Breakdown.LANDING_PAGE]: string;
  [Breakdown.CREATIVE_ID]: string;

  comments?: number;
  shares?: number;
  likes?: number;
  callToActionType?: 'LEARN_MORE';

  [Breakdown.FACEBOOK_PAGE_NAME]?: string;
  [Breakdown.FACEBOOK_PAGE_ID]?: string;

  [Breakdown.CAMPAIGN_ID]?: string;
  [Breakdown.ADSET_ID]?: string;
  [Breakdown.CAMPAIGN_NAME]?: string;
  [Breakdown.ADSET_NAME]?: string;
  [Breakdown.AD_ACCOUNT_ID]?: string;
  [Breakdown.AD_ACCOUNT_NAME]?: string;
};

export enum AdCreativeAssetType {
  TEXT = 'TEXT',
  DOCUMENT = 'DOCUMENT',
  EVENT = 'EVENT',
  FOLLOW = 'FOLLOW',
  SPOTLIGHT = 'SPOTLIGHT',
  IMAGE = 'IMAGE',
  DYNAMIC_IMAGE = 'DYNAMIC_IMAGE',
  MULTI_IMAGE = 'MULTI_IMAGE',
  JOB = 'JOB',
  LIVE_VIDEO = 'LIVE_VIDEO',
  VIDEO = 'VIDEO',
  DYNAMIC_VIDEO = 'DYNAMIC_VIDEO',
  CAROUSEL = 'CAROUSEL',
  MIXED = 'MIXED',
  ARTICLE = 'ARTICLE',
  AD_INMAIL = 'AD_INMAIL',
  DYNAMIC_CREATIVE = 'DYNAMIC',
  PRODUCT_CATALOG = 'PRODUCT_CATALOG',
  POLL = 'POLL',
  UNKNOWN = 'UNKNOWN'
}

export type AdCreativeAsset = { id: string; title: string; permalinkUrl?: string } & (
  | AdCreativeImageAsset
  | AdCreativeVideoAsset
  | AdCreativeDocumentAsset
  | AdCreativeUnknownAsset
);

export type AdCreativeImageAsset = {
  type: AdCreativeAssetType.IMAGE;
  source: string;
  imageHeight?: string;
  imageWidth?: string;
};

export type AdCreativeVideoAsset = {
  type: AdCreativeAssetType.VIDEO;
  source?: string;
  embedHtml?: string;
};

export type AdCreativeDocumentAsset = {
  type: AdCreativeAssetType.DOCUMENT;
  source: string;
};

export type AdCreativeUnknownAsset = {
  type: AdCreativeAssetType.UNKNOWN;
  source?: string;
  permalinkUrl?: string;
  imageHeight?: string;
  imageWidth?: string;
  embedHtml?: string;
};
