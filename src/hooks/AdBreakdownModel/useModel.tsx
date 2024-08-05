import { useQueryClient } from '@tanstack/react-query';
import { Dispatch, SetStateAction, useCallback, useEffect, useMemo } from 'react';
import {
  getCustomDimensionFields,
  getDimensionFields
} from '#/src/components/filters/AdBreakdownFilter/useAdBreakdownFilters';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { useModelHashes } from '#/src/hooks/AdBreakdownModel/useModelHashes';
import { compileRequestParams } from '#/src/hooks/AdBreakdownModel/utils/compileRequestParams';
import {
  getLimitedVisualizationAxisColumns,
  getVisualizationAxisColumns
} from '#/src/hooks/AdBreakdownModel/visualization/axisColumns';
import { useModelFields } from '#/src/hooks/useModelFields';
import { getContentItemByPublicKeyQueryKey } from '#/src/queries/useContentItemByPublicKeyQuery';
import {
  AdBreakdownModel,
  AdBreakdownModelSetters,
  AdBreakdownSpecs,
  AxisAssignment
} from '#/src/types/AdBreakdownModel';
import { AdsAccount } from '#/src/types/AdsAccount';
import type { ChartType } from '#/src/types/ChartType';
import type { ContentItem, ContentItemPublicKey } from '#/src/types/ContentItem';
import { ContentItemByPublicKey } from '#/src/types/ContentItem';
import { createModel } from './createModel';
import { getVisualizationColumns, shouldIncludeThumbnail } from './utils/index';

export const useModel = (props: {
  id: ContentItem['id'] | ContentItemPublicKey;
  value: AdBreakdownSpecs;
  setValue: Dispatch<SetStateAction<AdBreakdownSpecs>>;
}): AdBreakdownModel => {
  const { id, value, setValue } = props;

  const [workspace] = useWorkspace();
  const { modelFields, modelFieldsMap } = useModelFields(value.config.adsAccountId);

  const model = useMemo<AdBreakdownModelSetters>(() => {
    return createModel(setValue, modelFieldsMap);
  }, [setValue, modelFieldsMap]);

  const hashes = useModelHashes(value);

  const includeThumbnail = shouldIncludeThumbnail(value.config.breakdown, modelFieldsMap);

  const getModelAxisColumns = useCallback(
    (
      axis: AxisAssignment,
      viz: ChartType = value.config.selectedVisualization,
      nolimit?: boolean
    ) => {
      return nolimit
        ? getVisualizationAxisColumns(getVisualizationColumns(value, viz), axis)
        : getLimitedVisualizationAxisColumns(value, axis, viz);
    },
    [value.visualization.columns, value.config.selectedVisualization]
  );

  const compileModelDynamicResultRequestBody = useCallback(
    (viz: ChartType = value.config.selectedVisualization, modelData: AdBreakdownSpecs = value) =>
      compileRequestParams(modelData, viz),
    [value]
  );

  const queryClient = useQueryClient();
  const publicReport = queryClient.getQueryData<ContentItemByPublicKey>(
    getContentItemByPublicKeyQueryKey(id)
  );

  const adsAccount =
    publicReport?.adAccount ||
    (workspace?.adsAccount?.find((acc) => acc.id === value.config.adsAccountId) as AdsAccount);

  useEffect(() => {
    if (!modelFields) {
      return;
    }

    const dimensionFields = getDimensionFields(modelFields, { includeNotVisible: true });

    if (
      !dimensionFields.some((field) => field.propertyName === value.config.breakdown) &&
      !getCustomDimensionFields(modelFields).some(
        (field) => field.propertyName === value.config.breakdown
      )
    ) {
      model.setBreakdown(
        dimensionFields.filter((field) => field.visible)[0]?.propertyName ||
          dimensionFields[0].propertyName
      );
    }
  }, [modelFields]);

  return useMemo<AdBreakdownModel>(() => {
    return {
      id,
      modelData: value,
      modelFields,
      modelFieldsMap,
      ...model,
      ...hashes,

      adsAccount,
      includeThumbnail,
      getAxisColumns: getModelAxisColumns,
      compileDynamicResultRequestBody: compileModelDynamicResultRequestBody
    };
  }, [id, value, model, modelFieldsMap, adsAccount]);
};
