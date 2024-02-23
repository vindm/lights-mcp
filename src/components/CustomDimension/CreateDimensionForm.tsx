import React, { useCallback } from 'react';
import { FieldValues } from 'react-hook-form';
import { useCreateCustomBreakdownMutation } from '#/src/queries/useCustomDimensionsQuery';
import { DimensionForm, DimensionFormProps } from './DimensionForm';

export const CreateDimensionForm: React.FC<
  Omit<DimensionFormProps, 'mode' | 'onSubmit'> & {
    onSuccess?: () => void;
  }
> = (props) => {
  const { onSuccess, ...rest } = props;
  const createCustomBreakdown = useCreateCustomBreakdownMutation();

  const formHandler = useCallback(
    async (form: FieldValues) => {
      const res = await createCustomBreakdown.mutateAsync(form);
      await onSuccess?.();
      return res;
    },
    [createCustomBreakdown, onSuccess]
  );

  const invalidNames = props.dimensions?.map((dimension) => dimension.name.toLowerCase().trim());

  return <DimensionForm {...rest} onSubmit={formHandler} invalidNames={invalidNames} />;
};
