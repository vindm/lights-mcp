import React, { useCallback } from 'react';
import type { FieldValues } from 'react-hook-form';
import { useAnalytics } from '#/packages/analytics';
import { useUpdateCustomBreakdownMutation } from '#/src/components/CustomDimension/useCustomDimensionsQuery';
import type { CustomDimension } from '#/src/types/CustomDimension';
import { DimensionForm, DimensionFormProps } from './DimensionForm';

export const EditDimensionForm: React.FC<
  Omit<DimensionFormProps, 'mode' | 'onSubmit'> & {
    onSuccess?: (res: CustomDimension) => void;
  }
> = (props) => {
  const { onSuccess, ...rest } = props;
  const updateCustomBreakdown = useUpdateCustomBreakdownMutation();
  const analytics = useAnalytics();

  const formHandler = useCallback(
    async (form: FieldValues) => {
      const res = await updateCustomBreakdown.mutateAsync(form as CustomDimension);
      analytics.track('customMetric.update');
      await onSuccess?.(res);

      return res;
    },
    [updateCustomBreakdown, analytics, onSuccess]
  );

  return <DimensionForm {...rest} onSubmit={formHandler} mode={'edit'} />;
};
