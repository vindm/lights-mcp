import { AdCreativeAssetType } from '#/src/components/AdCreative/enums';

export type AdCreative = {
  adId: string;
  adName: string;
  body: string;
  title: string;
  cta: string;
  ctaUrl?: string;
  landingPage: string;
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
  type: AdCreativeAssetType.IMAGE;
  source?: string;
  embedHtml?: string;
};
