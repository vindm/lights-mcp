import { Dispatch, SetStateAction, useMemo } from 'react';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import { useModelHashes } from '#/src/hooks/AdBreakdownModel/useModelHashes';
import { getAxisColumns } from '#/src/hooks/AdBreakdownModel/utils/axisColumns';
import { getAdBreakdownResultQueryHash } from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryHash';
import {
  AdBreakdownModel,
  AdBreakdownModelSetters,
  AdBreakdownSpecs,
  AxisAssignment
} from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import type { ContentItem, ContentItemPublicKey } from '#/src/types/ContentItem';
import { createModel } from './createModel';
import { compileDynamicResultRequestBody, shouldIncludeThumbnail } from './utils';

export const useModel = (props: {
  id: ContentItem['id'] | ContentItemPublicKey;
  value: AdBreakdownSpecs;
  setValue: Dispatch<SetStateAction<AdBreakdownSpecs>>;
}): AdBreakdownModel => {
  const { id, value, setValue } = props;

  const [workspace] = useWorkspace();

  const model = useMemo<AdBreakdownModelSetters>(() => createModel(setValue), [setValue]);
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

  const getAdsAccount = () => {
    return workspace?.adsAccount?.find((acc) => acc.id === value.config.adsAccountId);
  };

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
  }, [id, value, model]);
};
