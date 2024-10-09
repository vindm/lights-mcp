import React, { forwardRef } from 'react';
import { usePromotedPagesQuery } from '#/packages/ads-account/queries/usePromotedPagesQuery';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { Select, SelectProps } from '#/packages/ui';

export interface FacebookPageControlProps extends Omit<SelectProps, 'options'> {
  adsAccountId?: AdsAccount['id'];
}

export const FacebookPageControl: React.FC<FacebookPageControlProps> = forwardRef((props, ref) => {
  const { adsAccountId, ...rest } = props;
  const findPromotedPages = usePromotedPagesQuery(adsAccountId);

  const options = (findPromotedPages.data || []).map((it) => ({
    label: it.pageName,
    value: it.pageId
  }));

  if (findPromotedPages.isLoading) {
    return <div></div>;
  }

  return <Select wFull size={'xs'} color={'default'} options={options} ref={ref} {...rest} />;
});
