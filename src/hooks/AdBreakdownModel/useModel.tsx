import { Dispatch, SetStateAction, useMemo } from 'react';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { useModelHashes } from '#/src/hooks/AdBreakdownModel/useModelHashes';
import { compileRequestParams } from '#/src/hooks/AdBreakdownModel/utils/compileRequestParams';
import { getVisualizationAxisColumns } from '#/src/hooks/AdBreakdownModel/visualization/axisColumns';
import { visualizationDeclarations } from '#/src/hooks/AdBreakdownModel/visualization/visualizationDeclarations';
import { useModelFields } from '#/src/hooks/useModelFields';
import { getAdBreakdownResultQueryHash } from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryHash';
import {
  AdBreakdownModel,
  AdBreakdownModelSetters,
  AdBreakdownSpecs,
  AxisAssignment
} from '#/src/types/AdBreakdownModel';
import type { ChartType } from '#/src/types/ChartType';
import type { ContentItem, ContentItemPublicKey } from '#/src/types/ContentItem';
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

  const model = useMemo<AdBreakdownModelSetters>(
    () => createModel(setValue, modelFieldsMap),
    [setValue, modelFieldsMap]
  );

  const hashes = useModelHashes(value);

  const includeThumbnail = () => shouldIncludeThumbnail(value.config.breakdown);

  const getModelAxisColumns = (
    axis: AxisAssignment,
    viz: ChartType = value.config.selectedVisualization
  ) => {
    const limit = visualizationDeclarations[viz].axes[axis].limit;

    return getVisualizationAxisColumns(getVisualizationColumns(value, viz), axis).slice(
      0,
      limit ?? Infinity
    );
  };

  const compileModelDynamicResultRequestBody = (
    viz: ChartType = value.config.selectedVisualization,
    modelData: AdBreakdownSpecs = value
  ) => compileRequestParams(modelData, viz);

  const compileModelConfigHash = (
    viz: ChartType = value.config.selectedVisualization,
    modelData = value
  ) => getAdBreakdownResultQueryHash(modelData, viz);

  const getAdsAccount = () => {
    return workspace?.adsAccount?.find((acc) => acc.id === value.config.adsAccountId);
  };

  return useMemo<AdBreakdownModel>(() => {
    return {
      id,
      modelData: value,
      modelFields,
      modelFieldsMap,
      ...model,
      ...hashes,

      getAdsAccount,
      includeThumbnail,
      getAxisColumns: getModelAxisColumns,
      compileDynamicResultRequestBody: compileModelDynamicResultRequestBody,
      compileModelConfigHash
    };
  }, [id, value, model, hashes, modelFieldsMap]);
};
