import React, { useCallback } from 'react';
import type { FieldValues } from 'react-hook-form';
import type { CustomDimension } from '#/src/types/CustomDimension';
import { useUpdateCustomBreakdownMutation } from '#/src/queries/useCustomDimensionsQuery';
import { DimensionForm } from './DimensionForm';

export const EditDimensionForm: React.FC<{
  onSuccess?: () => void;
  value: CustomDimension;
  referenceValue?: string;
}> = (props) => {
  const { value, referenceValue, onSuccess } = props;
  const updateCustomBreakdown = useUpdateCustomBreakdownMutation();

  const formHandler = useCallback(
    async (form: FieldValues) => {
      const res = await updateCustomBreakdown.mutateAsync(form as CustomDimension);
      await onSuccess?.();

      return res;
    },
    [updateCustomBreakdown, onSuccess]
  );

  return (
    <DimensionForm
      value={value}
      referenceValue={referenceValue}
      onSubmit={formHandler}
      mode={'edit'}
    />
  );
};
