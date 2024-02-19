import React, { useCallback } from 'react';
import { FieldValues } from 'react-hook-form';
import type { CustomDimension } from '#/src/types/CustomDimension';
import { useCreateCustomBreakdownMutation } from '#/src/queries/useCustomDimensionsQuery';
import { DimensionForm } from './DimensionForm';

export const CreateDimensionForm: React.FC<{
  onSuccess?: () => void;
  value?: Partial<CustomDimension>;
}> = (props) => {
  const { value, onSuccess } = props;
  const createCustomBreakdown = useCreateCustomBreakdownMutation();

  const formHandler = useCallback(
    async (form: FieldValues) => {
      const res = await createCustomBreakdown.mutateAsync(form);
      await onSuccess?.();
      return res;
    },
    [createCustomBreakdown, onSuccess]
  );

  return <DimensionForm value={value} onSubmit={formHandler} />;
};
