import React, { useCallback } from 'react';
import { FieldValues } from 'react-hook-form';
import {
  CustomBreakdown,
  useUpdateCustomBreakdownMutation
} from '#/src/queries/useCustomDimensionsQuery';
import { DimensionForm } from './DimensionForm';

export const EditDimensionForm: React.FC<{
  onSuccess?: () => void;
  value: CustomBreakdown;
}> = (props) => {
  const { value, onSuccess } = props;
  const updateCustomBreakdown = useUpdateCustomBreakdownMutation();

  const formHandler = useCallback(
    async (form: FieldValues) => {
      await updateCustomBreakdown.mutateAsync(form);
      await onSuccess?.();
    },
    [updateCustomBreakdown, onSuccess]
  );

  return <DimensionForm value={value} onSubmit={formHandler} mode={'edit'} />;
};
