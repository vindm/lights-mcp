import { QueriesObserver, useMutation, useQueryClient } from '@tanstack/react-query';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { toast } from 'react-toastify';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';

import { useAdBreakdownQueryKey } from '#/packages/answer/queries/useAdBreakdownResultQuery/useAdBreakdownResultQuery';
import { AdBreakdownResult } from '#/packages/answer/types/AdBreakdownResult';
import { PaginationMeta } from '#/packages/answer/types/PaginationMeta';
import { ContentItem } from '#/packages/content-item';
import { useContentItems } from '#/packages/content-item/hooks/useContentItems';
import { getContentItemQueryKey } from '#/packages/content-item/queries/useContentItemQuery';
import { useModelAdsAccounts } from '#/packages/model/hooks/AdBreakdownModel/useModelAdsAccount';
import { AdBreakdownModel } from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { ModelField } from '#/packages/model-field';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { getBreakdownsPropertyNames } from '#/packages/model-field/utils/getBreakdownsPropertyNames';
import { Summary } from '#/src/components/visualizations/AdBreakdownTable/summary/useSummaryQuery';
import backendHttpClient from '#/src/libs/api/backendHttpClient';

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
          config: {
            ...model.modelData.config,
            breakdown: getBreakdownsPropertyNames(model.modelData.config.breakdowns)[0]
          }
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

  const pendingReportDataRef = useRef<string | null>(null);

  const { mutate: sendFrontendResponse } = useMutation<
    any,
    Error,
    { requestId: string; data: any }
  >({
    mutationFn: ({ requestId, data }) => {
      return backendHttpClient.post(`/adgen/frontend_response/${requestId}`, data);
    },
    onSuccess: () => {
      /* eslint no-console: "off" */
      console.log('Frontend response sent successfully');
    },
    onError: (error) => {
      console.error('Error sending frontend response:', error);
      toast.error('Failed to send response to AI copilot');
    }
  });

  const onDelayedMessage = useCallback(() => {
    if (pendingReportDataRef.current && !reportIsLoading) {
      sendFrontendResponse({
        requestId: pendingReportDataRef.current,
        data: {
          model: report,
          visualization_answer: visualizationData,
          table_answer: tableData,
          table_summary: tableSummary,
          table_pagination: tablePagination,
          ads_accounts: adsAccounts
        }
      });
      pendingReportDataRef.current = null;
    }
  }, [
    sendFrontendResponse,
    reportIsLoading,
    report,
    visualizationData,
    tableData,
    tableSummary,
    tablePagination,
    adsAccounts
  ]);

  const onPendingUpdate = useCallback((requestId) => {
    pendingReportDataRef.current = requestId;
  }, []);

  return {
    adsAccounts,
    modelFields,
    report,
    reportIsLoading,
    tableData,
    tableSummary,
    tablePagination,
    visualizationData: visualizationData || [{}],
    onDelayedMessage,
    onPendingUpdate
  };
};
