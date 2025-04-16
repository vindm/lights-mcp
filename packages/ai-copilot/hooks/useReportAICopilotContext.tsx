import { QueriesObserver, QueryObserver, useQueryClient } from '@tanstack/react-query';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { ContentItem } from '#/packages/content-item';
import { useContentItems } from '#/packages/content-item/hooks/useContentItems';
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
  model: AdBreakdownModel | null;
}): {
  adsAccounts?: {
    id: AdsAccount['adsAccountId'];
    name: AdsAccount['adsAccountName'];
    type: AdsAccount['type'];
    currency: AdsAccount['currency'];
  }[];
  modelFields?: ModelField[];
  report?: Pick<ContentItem, 'id' | 'name' | 'description'> & {
    parentName: ContentItem['name'];
    parentDescription: ContentItem['description'];
    modelData: AdBreakdownModel['modelData'];
    adsAccounts: AdBreakdownModel['adsAccounts'];
  };
  reportIsLoading: boolean;
  tableData?: AdBreakdownResult['result'];
  tableSummary?: Summary;
  tablePagination?: PaginationMeta;
  visualizationData?: AdBreakdownResult['result'];
} => {
  const { model } = props;
  const { id, modelData: specs } = model || {};

  const queryClient = useQueryClient();
  const [counterHack, setCounterHack] = useState(0);

  const { modelFields } = useModelFieldsByAdsAccountIds(specs?.config.adsAccountIds);

  const adsAccounts =
    useModelAdsAccounts(id)
      ?.filter((acc) => !acc.deletedAt)
      .map((acc) => ({
        id: acc.id,
        name: acc.adsAccountName,
        type: acc.type,
        currency: acc.currency
      })) || undefined;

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
    selectedChart: ChartType.TABLE
  });

  const contentItem = queryClient.getQueryData<ContentItem>(getContentItemQueryKey(model?.id));

  const { itemsParentMap, contentItemsMap } = useContentItems({});
  const parentContentItem = contentItemsMap.get(itemsParentMap.get(model?.id));

  const visualizationData = queryClient.getQueryData<AdBreakdownResult>(visQueryKey)?.result;

  const tableData = queryClient.getQueryData<AdBreakdownResult>(tableQueryKey)?.result;

  const createSummaryKey = useCallback(
    (isPublic?: boolean) => [
      'summary',
      model?.id,
      tableQueryKey[2],
      isPublic,
      contentItem?.specs?.config?.filters
    ],
    [model?.id, tableQueryKey, contentItem?.specs?.config?.filters]
  );

  const tableSummary = [false, true, undefined]
    .map((isPublic) => queryClient.getQueryData<Summary>(createSummaryKey(isPublic)))
    .find(Boolean);

  const tablePaginationKey = useMemo(
    () => [
      'pagination-meta',
      model?.id,
      tableQueryKey[2],
      tableQueryKey[3],
      contentItem?.specs.config.filters
    ],
    [model?.id, tableQueryKey, contentItem?.specs?.config?.filters]
  );
  const tablePagination = queryClient.getQueryData<PaginationMeta>(tablePaginationKey);

  useEffect(() => {
    const observer = new QueriesObserver(queryClient, [
      { queryKey: getContentItemQueryKey(model?.id) },
      { queryKey: visQueryKey },
      { queryKey: tableQueryKey },
      { queryKey: tablePaginationKey }
    ]);

    const unsubscribe = observer.subscribe((result) => {
      // This is a hack to force the re-render with the new data from query cache
      setCounterHack((prev) => prev + 1);
    });

    return () => unsubscribe();
  }, [queryClient, model?.id, visQueryKey, tableQueryKey, tablePaginationKey]);

  const report =
    (contentItem &&
      parentContentItem &&
      model && {
        id: contentItem?.id,
        name: contentItem?.name,
        description: contentItem?.description,
        parentName: parentContentItem?.name,
        parentDescription: parentContentItem?.description,
        modelData: {
          ...model?.modelData,
          config: { ...model.modelData.config, breakdown: model.modelData.config.breakdowns[0] }
        },
        adsAccounts: model?.adsAccounts
      }) ||
    undefined;

  const reportIsLoading = !(
    contentItem &&
    parentContentItem &&
    model &&
    model.modelData &&
    tableData &&
    visualizationData
  );

  return {
    adsAccounts,
    modelFields,
    report,
    reportIsLoading,
    tableData,
    tableSummary,
    tablePagination,
    visualizationData: visualizationData || [{}]
  };
};
