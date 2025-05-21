import { useCallback } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { buildCustomDimensionPropertyName } from '#/packages/custom-dimension/components/InlineForm/utils';
import { CustomDimension } from '#/packages/custom-dimension/types/CustomDimension';
import {
  useCreateCustomBreakdownMutation,
  useCustomBreakdownQuery,
  useDeleteCustomBreakdownMutation
} from '../queries/useCustomDimensionsQuery';

export const useCreateDimension = (props: {
  onSubmit?: (form: Partial<CustomDimension>) => void | Promise<void>;
  onSuccess?: (result: CustomDimension) => void | Promise<void>;
}) => {
  const { onSubmit, onSuccess } = props;

  const analytics = useAnalytics();

  const { data: customBreakdowns } = useCustomBreakdownQuery();
  const createCustomBreakdown = useCreateCustomBreakdownMutation();
  const deleteCustomBreakdown = useDeleteCustomBreakdownMutation();

  const formHandler = useCallback(
    async (form: Partial<CustomDimension>) => {
      if (createCustomBreakdown.isPending || deleteCustomBreakdown.isPending) {
        return;
      }

      await onSubmit?.(form);

      const nextPropertyName = buildCustomDimensionPropertyName(form.name);
      const existed = customBreakdowns?.find((custom) => custom.propertyName === nextPropertyName);

      if (existed) {
        await deleteCustomBreakdown.mutateAsync(existed);
      }

      await createCustomBreakdown.mutateAsync(form, {
        onSuccess: async (data) => {
          analytics.track('report.dimension.create');

          await onSuccess?.(data);
        }
      });
    },
    [analytics, createCustomBreakdown, deleteCustomBreakdown, customBreakdowns, onSubmit, onSuccess]
  );

  return formHandler;
};
