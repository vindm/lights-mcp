import { useCallback } from 'react';
import { useAnalytics } from '#/packages/analytics';
import { CustomDimension } from '#/packages/custom-dimension/types/CustomDimension';
import { useUpdateCustomBreakdownMutation } from '../queries/useCustomDimensionsQuery';

export const useUpdateDimension = (props: {
  onSubmit?: (form: CustomDimension) => void | Promise<void>;
  onSuccess?: (result: CustomDimension) => void | Promise<void>;
}) => {
  const { onSubmit, onSuccess } = props;
  const updateCustomBreakdown = useUpdateCustomBreakdownMutation();
  const analytics = useAnalytics();

  const formHandler = useCallback(
    async (form: CustomDimension) => {
      if (updateCustomBreakdown.isPending) {
        return;
      }

      await onSubmit?.(form);

      await updateCustomBreakdown.mutateAsync(form, {
        onSuccess: async (result) => {
          analytics.track('report.dimension.custom.edit');

          await onSuccess?.(result);
        }
      });
    },
    [analytics, updateCustomBreakdown, onSubmit, onSuccess]
  );

  return formHandler;
};
