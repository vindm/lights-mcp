import React, { useCallback } from 'react';
import { FieldValues } from 'react-hook-form';
import { useAnalytics } from '#/packages/analytics';
import { useCreateCustomBreakdownMutation } from '#/packages/custom-dimension/queries/useCustomDimensionsQuery';
import { CustomDimension } from '#/packages/custom-dimension/types/CustomDimension';
import { DimensionForm, DimensionFormProps } from './DimensionForm';

export const CreateDimensionForm: React.FC<
  Omit<DimensionFormProps, 'mode' | 'onSubmit'> & {
    onSuccess?: (res: CustomDimension) => void;
  }
> = (props) => {
  const { onSuccess, ...rest } = props;
  const createCustomBreakdown = useCreateCustomBreakdownMutation();
  const analytics = useAnalytics();

  const formHandler = useCallback(
    async (form: FieldValues) => {
      form?.expressions?.forEach((expression) => {
        expression?.rules?.forEach((rule) => {
          delete rule?.adAccountIds;
        });
        delete expression?.rule?.adAccountIds;
      });
      const res = await createCustomBreakdown.mutateAsync(form);
      analytics.track('customMetric.create');
      await onSuccess?.(res);
      return res;
    },
    [analytics, createCustomBreakdown, onSuccess]
  );

  const invalidNames = props.dimensions?.map((dimension) => dimension.name.toLowerCase().trim());

  return <DimensionForm {...rest} onSubmit={formHandler} invalidNames={invalidNames} />;
};
