import React from 'react';
import { AdBreakdownModelValue } from '#/src/hooks/AdBreakdownModel';
import { useFindPromotedPages } from '#/src/api/datamodel';
import { Select, SelectProps } from '#/packages/ui';
import { Controller } from 'react-hook-form';

export const FacebookPageValueInput: React.FC<{
  index: number;
  control: any;
  modelValue: AdBreakdownModelValue;
}> = (props) => {
  const { index, control, modelValue } = props;
  const adsAccountId = modelValue.adsAccountId;
  const findPromotedPages = useFindPromotedPages(adsAccountId);

  const options: SelectProps['options'] = (findPromotedPages.data || []).map((it) => ({
    label: it.pageName,
    value: it.pageId
  }));

  if (findPromotedPages.isLoading) {
    return <div></div>;
  }

  return (
    <Controller
      name={`conditions.${index}.value`}
      control={control}
      rules={{ required: true }}
      render={({ field }) => (
        <Select wFull size={'xs'} color={'default'} options={options} {...field} />
      )}
    />
  );
};
