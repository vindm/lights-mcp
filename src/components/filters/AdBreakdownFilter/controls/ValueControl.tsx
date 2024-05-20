import React from 'react';
import { Controller } from 'react-hook-form';
import { NumericValueControl } from '#/src/components/filters/AdBreakdownFilter/controls/NumericValueControl';
import {
  PercentageValueControl,
  PercentageValueController
} from '#/src/components/filters/AdBreakdownFilter/controls/PercentageValueController';
import { useWorkspaceAdsAccount } from '#/src/hooks/useWorkspaceAdsAccount';
import { useModelFieldsQuery } from '#/src/queries/useModelFieldsQuery';
import { Breakdown } from '#/src/types/Breakdown';
import { FieldRenderFormat } from '#/src/types/ModelField';
import { NUMERIC_FORMATS } from '#/src/utils/format/types';
import { FacebookPageControl } from './FacebookPageControl';
import { StringValueControl } from './StringValueControl';

export const ValueController = (props) => {
  const { propertyName, adsAccountId, ...rest } = props;

  const { data: modelFields, isLoading } = useModelFieldsQuery(adsAccountId);
  const currency = useWorkspaceAdsAccount(adsAccountId)?.currency;
  const field = modelFields?.find((field) => field.propertyName === propertyName);
  const format = field?.renderFormat as FieldRenderFormat;

  if (format === FieldRenderFormat.PERCENTAGE) {
    return <PercentageValueController format={format} currency={currency} {...rest} />;
  }

  return (
    <Controller
      {...rest}
      render={({ field }) =>
        propertyName === Breakdown.FACEBOOK_PAGE_ID ? (
          <FacebookPageControl adsAccountId={adsAccountId} {...rest} />
        ) : NUMERIC_FORMATS.includes(format) ? (
          <NumericValueControl format={format} currency={currency} {...rest} />
        ) : (
          <StringValueControl {...field} />
        )
      }
    />
  );
};
