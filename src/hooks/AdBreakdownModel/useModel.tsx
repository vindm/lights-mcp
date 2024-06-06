import { Dispatch, SetStateAction, useCallback, useEffect, useMemo } from 'react';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { useModelHashes } from '#/src/hooks/AdBreakdownModel/useModelHashes';
import { getAxisColumns } from '#/src/hooks/AdBreakdownModel/utils/axisColumns';
import { getAdBreakdownResultQueryHash } from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryHash';
import { useModelFieldsQuery } from '#/src/queries/useModelFieldsQuery';
import {
  AdBreakdownModel,
  AdBreakdownModelSetters,
  AdBreakdownSpecs,
  AxisAssignment
} from '#/src/types/AdBreakdownModel';
import { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';
import type { ContentItem, ContentItemPublicKey } from '#/src/types/ContentItem';
import { ModelField } from '#/src/types/ModelField';
import { AdsAccount } from '#/src/types/Workspace';
import { createModel } from './createModel';
import { compileDynamicResultRequestBody, shouldIncludeThumbnail } from './utils';

export type ModelFieldsMap = Map<ModelField['propertyName'], ModelField>;
export const useModelFields = (
  adsAccountId?: AdsAccount['id']
): {
  isLoading?: boolean;
  modelFields?: ModelField[];
  modelFieldsMap?: ModelFieldsMap;
} => {
  const { data: modelFields, isLoading } = useModelFieldsQuery(adsAccountId);

  const modelFieldsMap = useMemo<ModelFieldsMap | undefined>(
    () => modelFields && new Map(modelFields?.map((field) => [field.propertyName, field])),
    [modelFields]
  );

  return {
    isLoading,
    modelFields,
    modelFieldsMap
  };
};

export const useModel = (props: {
  id: ContentItem['id'] | ContentItemPublicKey;
  value: AdBreakdownSpecs;
  setValue: Dispatch<SetStateAction<AdBreakdownSpecs>>;
}): AdBreakdownModel => {
  const { id, value, setValue } = props;

  const [workspace] = useWorkspace();
  const { modelFieldsMap } = useModelFields(value?.config?.adsAccountId);

  const model = useMemo<AdBreakdownModelSetters>(
    () => createModel(setValue, modelFieldsMap),
    [setValue, modelFieldsMap]
  );
  const hashes = useModelHashes(value);

  const includeThumbnail = () => shouldIncludeThumbnail(value.config.breakdown);

  const getModelAxisColumns = (axis: AxisAssignment, viz?: ChartType) =>
    getAxisColumns(value.visualizations[viz || value.config.selectedVisualization].columns, axis);

  const compileModelDynamicResultRequestBody = (
    viz: ChartType,
    modelData: AdBreakdownSpecs = value
  ) => compileDynamicResultRequestBody(modelData, viz);

  const compileModalConfigHash = (viz: ChartType, modelData = value) =>
    getAdBreakdownResultQueryHash(modelData, viz);

  const getAdsAccount = useCallback(() => {
    return workspace?.adsAccount?.find((acc) => acc.id === value.config.adsAccountId);
  }, [workspace, value.config.adsAccountId]);

  useEffect(() => {
    if (!modelFieldsMap) {
      return;
    }

    if (!modelFieldsMap.has(value.config.breakdown)) {
      model.setBreakdown(Breakdown.AD_NAME);
    }

    model.setFilters(
      (value.config.filters || []).filter(
        (filter) =>
          !modelFieldsMap ||
          filter.conditions.every((condition) => modelFieldsMap.has(condition.propertyName))
      )
    );
  }, [modelFieldsMap]);

  return useMemo<AdBreakdownModel>(() => {
    return {
      id,
      modelData: value,
      ...model,

      getAdsAccount,

      includeThumbnail,
      getAxisColumns: getModelAxisColumns,
      compileDynamicResultRequestBody: compileModelDynamicResultRequestBody,
      compileModalConfigHash,

      ...hashes
    };
  }, [id, value, model, getAdsAccount]);
};
