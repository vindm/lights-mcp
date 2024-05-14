import React from 'react';
import type { TextInputProps } from '#/packages/ui';
import { useWorkspaceAdsAccount } from '#/src/hooks/useWorkspaceAdsAccount';
import { useModelFieldsQuery } from '#/src/queries/useModelFieldsQuery';
import { FieldRenderFormat } from '#/src/types/ModelField';
import type { AdsAccount } from '#/src/types/Workspace';
import { getFormatUnit } from '#/src/utils/format/getFormatUnit';
import { NUMERIC_FORMATS } from '#/src/utils/format/types';
import { NumericValueControl } from './NumericValueControl';
import { StringValueControl } from './StringValueControl';

export const MetricValueControl: React.FC<
  TextInputProps & {
    propertyName: string;
    adsAccountId?: AdsAccount['id'];
  }
> = (props) => {
  const { propertyName, adsAccountId, ...rest } = props;

  const currency = useWorkspaceAdsAccount(adsAccountId)?.currency;
  const { data: modelFields, isLoading } = useModelFieldsQuery(adsAccountId);

  const field = modelFields?.find((field) => field.propertyName === propertyName);
  const format = field?.renderFormat as FieldRenderFormat;

  if (isLoading) {
    return <div></div>;
  }

  if (NUMERIC_FORMATS.includes(format)) {
    const unit = getFormatUnit(format, currency);

    return <NumericValueControl unit={unit} {...rest} />;
  }

  return <StringValueControl {...rest} />;
};
