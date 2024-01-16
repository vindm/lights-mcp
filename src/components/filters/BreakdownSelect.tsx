import React from 'react';
import { Select, SelectProps } from '#/packages/ui';
import { Breakdown } from '#/src/types/Breakdown';
import { breakdownDescriptions, breakdownLabels } from '#/src/constants/breakdown';

export const breakdownOptions: SelectProps['options'] = [
  Breakdown.AD_NAME,
  Breakdown.ADSET_NAME,
  Breakdown.CAMPAIGN_NAME,
  Breakdown.VIDEO_ASSET,
  Breakdown.IMAGE_ASSET,
  Breakdown.COPY,
  Breakdown.HEADLINE,
  Breakdown.LANDING_PAGE
].map((value) => ({
  value,
  label: breakdownLabels[value as Breakdown],
  tooltip: breakdownDescriptions[value as Breakdown]
}));

export const BreakdownSelect = (props: Omit<SelectProps, 'options'>) => {
  return <Select options={breakdownOptions || []} {...props} />;
};
