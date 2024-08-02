import React from 'react';
import { Controller } from 'react-hook-form';
import { NumericValueControl } from '#/src/components/filters/AdBreakdownFilter/controls/NumericValueControl';
import { PercentageValueController } from '#/src/components/filters/AdBreakdownFilter/controls/PercentageValueController';
import { useModelFields } from '#/src/hooks/useModelFields';
import { useWorkspaceAdsAccount } from '#/src/hooks/useWorkspaceAdsAccount';
import { Breakdown } from '#/src/types/Breakdown';
import { FieldRenderFormat } from '#/src/types/ModelField';
import { NUMERIC_FORMATS } from '#/src/utils/format/types';
import { FacebookPageControl } from './FacebookPageControl';
import { StringValueControl } from './StringValueControl';

export const ValueController = (props) => {
  const { propertyName, adsAccountId, ...rest } = props;

  const { modelFieldsMap } = useModelFields(adsAccountId);
  const currency = useWorkspaceAdsAccount(adsAccountId)?.currency;
  const field = modelFieldsMap?.get(propertyName);
  const format = field?.renderFormat as FieldRenderFormat;

  if (format === FieldRenderFormat.PERCENTAGE) {
    return <PercentageValueController format={format} currency={currency} {...rest} />;
  }

  return (
    <Controller
      {...rest}
      render={({ field }) =>
        propertyName === Breakdown.FACEBOOK_PAGE_ID ? (
          <FacebookPageControl adsAccountId={adsAccountId} {...rest} {...field} />
        ) : NUMERIC_FORMATS.includes(format) ? (
          <NumericValueControl format={format} currency={currency} {...rest} {...field} />
        ) : (
          <StringValueControl data-testid={rest['data-testid']} {...field} />
        )
      }
    />
  );
};
