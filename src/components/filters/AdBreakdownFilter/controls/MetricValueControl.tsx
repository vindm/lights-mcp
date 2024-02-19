import React from 'react';
import type { TextInputProps } from '#/packages/ui';
import { FieldRenderFormat } from '#/src/types/ModelField';
import type { AdsAccount } from '#/src/types/Workspace';
import { useModelFieldsQuery } from '#/src/queries/useModelFieldsQuery';
import { NUMERIC_FORMATS } from '../constants';
import { StringValueControl } from './StringValueControl';
import { NumericValueControl } from './NumericValueControl';

const UNITS = {
  [FieldRenderFormat.USD]: '$',
  [FieldRenderFormat.PERCENTAGE]: '%'
};

export const MetricValueControl: React.FC<
  TextInputProps & {
    propertyName: string;
    adsAccountId?: AdsAccount['id'];
  }
> = (props) => {
  const { propertyName, adsAccountId, ...rest } = props;

  const { data: modelFields, isLoading } = useModelFieldsQuery(adsAccountId);

  const field = modelFields?.find((field) => field.propertyName === propertyName);
  const format = field?.renderFormat as FieldRenderFormat;

  if (isLoading) {
    return <div></div>;
  }

  if (NUMERIC_FORMATS.includes(format)) {
    const unit = UNITS[format as FieldRenderFormat.USD | FieldRenderFormat.PERCENTAGE];

    return <NumericValueControl unit={unit} {...rest} />;
  }

  return <StringValueControl {...rest} />;
};
