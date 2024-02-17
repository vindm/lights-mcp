import React, { useCallback } from 'react';
import { FieldValues } from 'react-hook-form';
import { useCreateCustomBreakdownMutation } from '#/src/queries/useCustomDimensionsQuery';
import { DimensionForm } from './DimensionForm';

export const CreateDimensionForm: React.FC<{
  onSuccess?: () => void;
}> = (props) => {
  const { value, onSuccess } = props;
  const createCustomBreakdown = useCreateCustomBreakdownMutation();

  const formHandler = useCallback(
    async (form: FieldValues) => {
      await createCustomBreakdown.mutateAsync(form);
      await onSuccess?.();
    },
    [createCustomBreakdown, onSuccess]
  );

  return <DimensionForm value={value} onSubmit={formHandler} />;
};
