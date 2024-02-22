import React, { useCallback } from 'react';
import type { FieldValues } from 'react-hook-form';
import type { CustomDimension } from '#/src/types/CustomDimension';
import { useUpdateCustomBreakdownMutation } from '#/src/queries/useCustomDimensionsQuery';
import { DimensionForm, DimensionFormProps } from './DimensionForm';

export const EditDimensionForm: React.FC<
  Omit<DimensionFormProps, 'mode' | 'onSubmit'> & {
    onSuccess?: () => void;
  }
> = (props) => {
  const { onSuccess, ...rest } = props;
  const updateCustomBreakdown = useUpdateCustomBreakdownMutation();

  const formHandler = useCallback(
    async (form: FieldValues) => {
      const res = await updateCustomBreakdown.mutateAsync(form as CustomDimension);
      await onSuccess?.();

      return res;
    },
    [updateCustomBreakdown, onSuccess]
  );

  return <DimensionForm {...rest} onSubmit={formHandler} mode={'edit'} />;
};
