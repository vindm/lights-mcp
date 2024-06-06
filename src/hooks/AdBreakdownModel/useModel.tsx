import { Dispatch, SetStateAction, useCallback, useMemo } from 'react';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { useVisualizationFocusedAxesState } from '#/src/hooks/AdBreakdownModel/useChartSettingsModel';
import { useModelHashes } from '#/src/hooks/AdBreakdownModel/useModelHashes';
import { compileRequestParams } from '#/src/hooks/AdBreakdownModel/utils/compileRequestParams';
import {
  getLimitedVisualizationAxisColumns,
  getVisualizationAxisColumns
} from '#/src/hooks/AdBreakdownModel/visualization/axisColumns';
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
import { AdsAccount } from '#/src/types/Workspace';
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

  const includeThumbnail = useCallback(
    () => shouldIncludeThumbnail(value.config.breakdown),
    [value.config.breakdown]
  );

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

  const compileModelConfigHash = useCallback(
    (viz: ChartType = value.config.selectedVisualization, modelData = value) =>
      getAdBreakdownResultQueryHash(modelData, viz),
    [value]
  );

  const adsAccount = workspace?.adsAccount?.find(
    (acc) => acc.id === value.config.adsAccountId
  ) as AdsAccount;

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
      compileDynamicResultRequestBody: compileModelDynamicResultRequestBody,
      compileModelConfigHash
    };
  }, [id, value, model, hashes, modelFieldsMap, adsAccount]);
};
