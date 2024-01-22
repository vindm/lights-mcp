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
  [Breakdown.FACEBOOK_PAGE_ID]: 'Facebook page',
  [Breakdown.FACEBOOK_PAGE_NAME]: 'Facebook page',
  [Breakdown.ASSET_TYPE]: 'Asset type'
};

export const breakdownDescriptions: Record<Breakdown, string> = {
  [Breakdown.AD_ID]: '',
  [Breakdown.AD_NAME]: 'Group together ads with identical names or post IDs.',
  [Breakdown.ADSET_NAME]: 'Group together ads with identical Adset names.',
  [Breakdown.CAMPAIGN_NAME]: 'Group together ads with identical Campaign names.',
  [Breakdown.VIDEO_ASSET]: 'Group together results from ads with current identical videos.',
  [Breakdown.IMAGE_ASSET]: 'Group together results from ads with current identical images.',
  [Breakdown.COPY]: 'Group together results from ads with current identical copy.',
  [Breakdown.HEADLINE]: 'Group together results from ads with current identical headlines.',
  [Breakdown.LANDING_PAGE]:
    'Group together results from ads that lead to current identical landing pages.',
  [Breakdown.FACEBOOK_PAGE_ID]:
    'Group together results from ads with current identical Facebook pages',
  [Breakdown.FACEBOOK_PAGE_NAME]:
    'Group together results from ads with current identical Facebook pages',
  [Breakdown.ASSET_TYPE]: 'Group together results from ads with current identical asset types'
};
