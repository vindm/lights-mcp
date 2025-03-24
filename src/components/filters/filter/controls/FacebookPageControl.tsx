import React, { forwardRef } from 'react';
import { usePromotedPagesQuery } from '#/packages/ads-account/queries/usePromotedPagesQuery';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { Select, SelectProps } from '#/packages/ui';

export interface FacebookPageControlProps extends Omit<SelectProps, 'options'> {
  adsAccountIds?: AdsAccount['id'][];
}

export const FacebookPageControl: React.FC<FacebookPageControlProps> = forwardRef((props, ref) => {
  const { adsAccountIds, ...rest } = props;
  const findPromotedPages = usePromotedPagesQuery(adsAccountIds?.[0]);

  const options = (findPromotedPages.data || []).map((it) => ({
    label: it.pageName,
    value: it.pageId
  }));

  if (findPromotedPages.isLoading) {
    return <div></div>;
  }

  return (
    <Select
      wFull
      size={'xs'}
      color={'white'}
      weight={'outline'}
      options={options}
      ref={ref}
      {...rest}
    />
  );
});
