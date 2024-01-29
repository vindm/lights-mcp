import React from 'react';
import { Select, SelectProps } from '#/packages/ui';
import { AdBreakdownModelValue } from '#/src/types/AdBreakdownModel';
import { useFindPromotedPages } from '#/src/queries/useFindPromotedPages';

export interface FacebookPageControlProps extends Omit<SelectProps, 'options'> {
  modelValue: AdBreakdownModelValue;
}

export const FacebookPageControl: React.FC<FacebookPageControlProps> = (props) => {
  const { modelValue, ...rest } = props;
  const adsAccountId = modelValue.adsAccountId;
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
