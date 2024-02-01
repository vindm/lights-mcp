import React from 'react';
import { Select, SelectProps } from '#/packages/ui';
import { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { useFindPromotedPages } from '#/src/queries/useFindPromotedPages';

export interface FacebookPageControlProps extends Omit<SelectProps, 'options'> {
  modelValue: AdBreakdownSpecs;
}

export const FacebookPageControl: React.FC<FacebookPageControlProps> = (props) => {
  const { modelValue, ...rest } = props;
  const adsAccountId = modelValue.config.adsAccountId;
  const findPromotedPages = useFindPromotedPages(adsAccountId);

  const options = (findPromotedPages.data || []).map((it) => ({
    label: it.pageName,
    value: it.pageId
  }));

  if (findPromotedPages.isLoading) {
    return <div></div>;
  }

  return <Select wFull size={'xs'} color={'default'} options={options} {...rest} />;
};
