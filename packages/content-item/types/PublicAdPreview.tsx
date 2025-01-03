export type PublicAdPreviewResponse = PublicAdPreview[];

export interface PublicAdPreview {
  accountId: string;
  adId: string;
  id: string;
  source: string;
  title: string;
  type: string;
  thumbnailSmall: any;
  permalinkUrl: string;
  embedHtml: string;
  loaded: boolean;
}

type PublicAdPreviewKey = string | null | undefined;

export type PublicAdPreviewQueryKey = [string, PublicAdPreviewKey];

export const getPublicAdPreviewQueryKey = (hash: string): PublicAdPreviewQueryKey => [
  'contentItemByKey',
  hash
];

export const getPublicAdPreviewQueryUrl = (hash: PublicAdPreviewKey) =>
  `/public-ad-preview/${hash}`;
