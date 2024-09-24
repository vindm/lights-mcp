import React, { forwardRef } from 'react';
import { Controller } from 'react-hook-form';
import { NumericValueControl } from '#/src/components/filters/AdBreakdownFilter/controls/NumericValueControl';

export const PercentageValueController = (props) => {
  return (
    <Controller
      {...props}
      rules={{
        min: 0,
        max: 100
      }}
      render={({ field }) => <PercentageValueControl {...field} />}
    />
  );
};

export const PercentageValueControl = forwardRef((props, ref) => {
  return (
    <NumericValueControl
      {...props}
      type={'number'}
      unit={'%'}
      min={1}
      max={100}
      step={1}
      pattern={null}
      ref={ref}
    />
  );
});

export const parsePercentageValue = (value) =>
  value === '' ? '' : isNaN(Number(value)) ? '' : value * 100;

export const formatPercentageValue = (value) =>
  value === '' ? '' : isNaN(Number(value)) ? value : value / 100;
