import React from 'react';
import { Breakdown } from '#/src/types/Breakdown';
import { AdBreakdownModelValue } from '#/src/hooks/AdBreakdownModel';
import { BREAKDOWN_FIELDS } from '../constants';
import { FacebookPageControl } from './FacebookPageControl';
import { StringValueControl } from './StringValueControl';
import { MetricValueControl } from './MetricValueControl';

export const ValueControl: React.FC<{
  fieldName: string;
  modelValue: AdBreakdownModelValue;
  value: any;
  onChange: (value: any) => void;
  className?: string;
}> = (props) => {
  const { fieldName, modelValue, ...rest } = props;

  if (fieldName === Breakdown.FACEBOOK_PAGE_ID) {
    return <FacebookPageControl modelValue={modelValue} {...rest} />;
  }

  if (BREAKDOWN_FIELDS.includes(fieldName as Breakdown)) {
    return <StringValueControl {...rest} />;
  }

  return <MetricValueControl fieldName={fieldName} modelValue={modelValue} {...rest} />;
};
