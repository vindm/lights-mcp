import { AdCreativeAssetType } from '#/src/components/AdCreative/enums';
import { Breakdown } from '#/src/types/Breakdown';

export type AdCreative = {
  adId: Breakdown.AD_ID;
  adName: Breakdown.AD_NAME;
  landingPage: Breakdown.LANDING_PAGE;
  body: string;
  title: string;
  cta: string;
  ctaUrl?: string;
  thumbnailUrl: string;
};

export type AdCreativeAsset = { id: string; title: string } & (
  | AdCreativeImageAsset
  | AdCreativeVideoAsset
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
