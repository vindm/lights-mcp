import { useQueryClient } from '@tanstack/react-query';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { useModelAdsAccounts } from '#/src/hooks/AdBreakdownModel/useModelAdsAccount';
import { useAdBreakdownQueryKey } from '#/src/queries/useAdBreakdownResultQuery/useAdBreakdownResultQuery';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { ChartType } from '#/src/types/ChartType';

export const useReportAICopilotContext = (props: { model: AdBreakdownModel }) => {
  const { model } = props;
  const { id, modelData: specs } = model || {};

  const queryClient = useQueryClient();

  const { modelFields } = useModelFieldsByAdsAccountIds(specs.config.adsAccountIds);

  const adsAccounts = useModelAdsAccounts(id);

  const visQueryKey = useAdBreakdownQueryKey({
    id,
    specs,
    isPublic: false,
    enabled: true
  });
  const tableQueryKey = useAdBreakdownQueryKey({
    id,
    specs,
    isPublic: false,
    enabled: true,
    selectedChart: ChartType.TABLE
  });

  const visualizationData = queryClient.getQueryData<AdBreakdownResult>(visQueryKey)?.result;
  const tableData = queryClient.getQueryData<AdBreakdownResult>(tableQueryKey)?.result;

  console.log(tableQueryKey, tableData);
  console.log(visQueryKey, visualizationData);

  return {
    adsAccounts,
    modelFields,
    tableData,
    visualizationData
  };
};
