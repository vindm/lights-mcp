import { useQueryClient } from '@tanstack/react-query';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { ContentItem } from '#/packages/content-item';
import { getContentItemQueryKey } from '#/packages/content-item/queries/useContentItemQuery';
import { ModelField } from '#/packages/model-field';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { PaginationMeta } from '#/src/components/visualizations/AdBreakdownTable/pagination/usePaginationMetaQuery';
import { Summary } from '#/src/components/visualizations/AdBreakdownTable/summary/useSummaryQuery';
import { useModelAdsAccounts } from '#/src/hooks/AdBreakdownModel/useModelAdsAccount';
import { useAdBreakdownQueryKey } from '#/src/queries/useAdBreakdownResultQuery/useAdBreakdownResultQuery';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { ChartType } from '#/src/types/ChartType';

export const useReportAICopilotContext = (props: {
  model: AdBreakdownModel;
}): {
  adsAccounts?: AdsAccount[];
  modelFields?: ModelField[];
  report?: ContentItem;
  tableData?: AdBreakdownResult['result'];
  tableSummary?: Summary;
  tablePagination?: PaginationMeta;
  visualizationData?: AdBreakdownResult['result'];
} => {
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

  const tableSummary = queryClient.getQueryData<Summary>([
    'summary',
    model?.id,
    tableQueryKey[2],
    tableQueryKey[3],
    report?.specs.config.filters
  ]);

  const tablePagination = queryClient.getQueryData<PaginationMeta>([
    'pagination-meta',
    model?.id,
    tableQueryKey[2],
    tableQueryKey[3],
    report?.specs.config.filters
  ]);

  return {
    adsAccounts,
    modelFields,
    report,
    tableData,
    tableSummary,
    tablePagination,
    visualizationData: visualizationData || [{}]
  };
};
