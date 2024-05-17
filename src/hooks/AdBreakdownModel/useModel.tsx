import { Dispatch, SetStateAction, useMemo } from 'react';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { useModelHashes } from '#/src/hooks/AdBreakdownModel/useModelHashes';
import { getVisualizationAxisColumns } from '#/src/hooks/AdBreakdownModel/utils/axisColumns';
import { compileRequestParams } from '#/src/hooks/AdBreakdownModel/utils/compileRequestParams';
import { getAdBreakdownResultQueryHash } from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryHash';
import { useModelFieldsQuery } from '#/src/queries/useModelFieldsQuery';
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

  const { data: modelFields } = useModelFieldsQuery(value.config.adsAccountId);

  const model = useMemo<AdBreakdownModelSetters>(
    () => createModel(setValue, modelFields),
    [setValue, modelFields]
  );
  const hashes = useModelHashes(value);

  const includeThumbnail = () => shouldIncludeThumbnail(value.config.breakdown);

  const getModelAxisColumns = (
    axis: AxisAssignment,
    viz: ChartType = value.config.selectedVisualization
  ) => getVisualizationAxisColumns(getVisualizationColumns(value, viz), axis);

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
      ...model,
      ...hashes,

      getAdsAccount,
      includeThumbnail,
      getAxisColumns: getModelAxisColumns,
      compileDynamicResultRequestBody: compileModelDynamicResultRequestBody,
      compileModelConfigHash
    };
  }, [id, value, model]);
};
