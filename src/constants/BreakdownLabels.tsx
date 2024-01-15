import { Breakdown } from '#/src/types/Breakdown';

export const breakdownLabels: Record<Breakdown, string> = {
  [Breakdown.AD_ID]: 'Ad id',
  [Breakdown.AD_NAME]: 'Ad name',
  [Breakdown.ADSET_NAME]: 'Adset name',
  [Breakdown.CAMPAIGN_NAME]: 'Campaign name',
  [Breakdown.VIDEO_ASSET]: 'Video',
  [Breakdown.IMAGE_ASSET]: 'Image',
  [Breakdown.COPY]: 'Copy',
  [Breakdown.HEADLINE]: 'Headline',
  [Breakdown.LANDING_PAGE]: 'Landing page',
  [Breakdown.FACEBOOK_PAGE_ID]: 'Facebook page'
};
