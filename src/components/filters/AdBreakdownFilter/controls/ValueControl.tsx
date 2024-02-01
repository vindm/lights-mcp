import React from 'react';
import { Breakdown } from '#/src/types/Breakdown';
import { BREAKDOWN_FIELDS } from '../constants';
import { FacebookPageControl } from './FacebookPageControl';
import { StringValueControl } from './StringValueControl';
import { MetricValueControl } from './MetricValueControl';
import { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';

export const ValueControl: React.FC<{
  propertyName: string;
  modelValue: AdBreakdownSpecs;
  value: any;
  onChange: (value: any) => void;
  className?: string;
}> = (props) => {
  const { propertyName, modelValue, ...rest } = props;

  if (propertyName === Breakdown.FACEBOOK_PAGE_ID) {
    return <FacebookPageControl modelValue={modelValue} {...rest} />;
  }

  if (BREAKDOWN_FIELDS.includes(propertyName as Breakdown)) {
    return <StringValueControl {...rest} />;
  }

  return <MetricValueControl propertyName={propertyName} modelValue={modelValue} {...rest} />;
};
