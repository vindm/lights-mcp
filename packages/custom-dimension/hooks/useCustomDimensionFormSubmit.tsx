import { useQueryClient } from '@tanstack/react-query';
import { useCallback } from 'react';
import { FieldValues } from 'react-hook-form';
import { useAnalytics } from '#/packages/analytics';

import {
  useCreateCustomBreakdownMutation,
  useUpdateCustomBreakdownMutation
} from '#/packages/custom-dimension/queries/useCustomDimensionsQuery';
import { CustomDimension } from '#/packages/custom-dimension/types/CustomDimension';
import { getModelFieldsQueryKey } from '#/packages/model-field/queries/useModelFieldsQuery';
import {
  addModelFieldIntoQueryCache,
  setModelFieldIntoQueryCache
} from '#/packages/model-field/utils/cache/cache';

export const useCustomDimensionFormSubmit = (props) => {
  const { adsAccountIds, onUpdated, onCreated } = props;

  const analytics = useAnalytics();
  const queryClient = useQueryClient();

  const updateCustomBreakdown = useUpdateCustomBreakdownMutation();
  const createCustomBreakdown = useCreateCustomBreakdownMutation();

  const saveHandler = useCallback(
    async (form: FieldValues) => {
      let res: CustomDimension;

      if (form.id) {
        res = await updateCustomBreakdown.mutateAsync(form as CustomDimension);
        onUpdated?.(res, {
          modelFieldsMap: setModelFieldIntoQueryCache(
            queryClient,
            getModelFieldsQueryKey(adsAccountIds),
            res
          )
        });
        analytics.track('customMetric.update');
        analytics.track('report.custom-breakdown.save.submit', {
          type: 'update'
        });
      } else {
        res = await createCustomBreakdown.mutateAsync(form as CustomDimension);

        onCreated?.(res, {
          modelFieldsMap: addModelFieldIntoQueryCache(
            queryClient,
            getModelFieldsQueryKey(adsAccountIds),
            res
          )?.map
        });
        analytics.track('customMetric.create');
        analytics.track('report.custom-breakdown.save.submit', {
          type: 'create'
        });
      }

      return res;
    },
    [
      analytics,
      updateCustomBreakdown,
      createCustomBreakdown,
      onCreated,
      onUpdated,
      adsAccountIds,
      queryClient
    ]
  );

  return saveHandler;
};
