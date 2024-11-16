import { useQueryClient } from '@tanstack/react-query';
import { ContentItem } from '#/packages/content-item';
import { getContentItemQueryKey } from '#/packages/content-item/queries/useContentItemQuery';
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

  const { modelFields } = useModelFieldsByAdsAccountIds(specs?.config.adsAccountIds);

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

  const report = queryClient.getQueryData<ContentItem>(getContentItemQueryKey(model?.id));
  const visualizationData = queryClient.getQueryData<AdBreakdownResult>(visQueryKey)?.result;
  const tableData = queryClient.getQueryData<AdBreakdownResult>(tableQueryKey)?.result;

  return {
    adsAccounts,
    modelFields,
    report,
    tableData,
    visualizationData
  };
};
