import React from 'react';
import { Select, SelectProps } from '#/packages/ui';
import { usePromotedPagesQuery } from '#/src/queries/usePromotedPagesQuery';
import { AdsAccount } from '#/src/types/Workspace';

export interface FacebookPageControlProps extends Omit<SelectProps, 'options'> {
  adsAccountId?: AdsAccount['id'];
}

export const FacebookPageControl: React.FC<FacebookPageControlProps> = (props) => {
  const { modelValue, ...rest } = props;
  const adsAccountId = modelValue.config.adsAccountId;
  const findPromotedPages = usePromotedPagesQuery(adsAccountId);

  const options = (findPromotedPages.data || []).map((it) => ({
    label: it.pageName,
    value: it.pageId
  }));

  if (findPromotedPages.isLoading) {
    return <div></div>;
  }

  return <Select wFull size={'xs'} color={'default'} options={options} {...rest} />;
};
