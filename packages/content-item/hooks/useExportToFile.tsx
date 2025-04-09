import { saveAs } from 'file-saver';
import { unparse } from 'papaparse';
import { useCallback } from 'react';
import { toast } from 'react-toastify';
import * as XLSX from 'xlsx';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useAnalytics } from '#/packages/analytics';
import {
  ModelFieldsMap,
  useModelFieldsByAdsAccounts
} from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { normalizeResponse } from '#/packages/model-field/utils/normalizeResponse';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import { PAYWALL_TYPE } from '#/packages/subscription/types/Checkout';
import httpClient from '#/src/api/backendHttpClient';
import { useReportModel } from '#/src/components/Report/Report';
import { useModelAdsAccounts } from '#/src/hooks/AdBreakdownModel/useModelAdsAccount';
import { AdBreakdownResultQueryKey } from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryKey';
import { getAdBreakdownResultQueryUrl } from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryUrl';
import { useAdBreakdownQueryKey } from '#/src/queries/useAdBreakdownResultQuery/useAdBreakdownResultQuery';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { AdBreakdownResult, QueryResultItem } from '#/src/types/AdBreakdownResult';
import { ChartType } from '#/src/types/ChartType';
import { sanitizeFilename } from '#/src/utils/sanitizeFilename';
import { useContentItems } from './useContentItems';
import { useContentItemsActionsContext } from '../components/ContentItemActionsProvider';
import {
  usePublishReportMutation,
  useUnpublishReportMutation
} from '../queries/usePublishReportMutation';
import { ContentItem } from '../types';

const EXCLUDED_KEYS = new Set(['countAdId', Breakdown.THUMBNAIL_URL, 'currency', 'previousPeriod']);

const transformData = (
  data: QueryResultItem,
  metadata: ModelFieldsMap | undefined,
  exclude = new Set(),
  breakdown?: Breakdown | null
) =>
  data.map((item: { [s: string]: unknown } | ArrayLike<unknown>) => {
    const filteredEntries = Object.entries(item)
      .filter(([key]) => !exclude.has(key))
      .sort(([keyA], [keyB]) => (keyA === breakdown ? -1 : keyB === breakdown ? 1 : 0));

    const transformed = Object.fromEntries(
      filteredEntries.map(([key, value]) => [metadata?.get(key)?.name || key, value])
    );

    return transformed;
  });

const createBlobAndDownload = (data: BlobPart, type: string, extension: string) => {
  const blob = new Blob([data], { type });
  saveAs(blob, `${sanitizeFilename(document.title)}.${extension}`);
};

const fetchData = async (
  queryKey: AdBreakdownResultQueryKey,
  adsAccounts?: AdsAccount[],
  model?: AdBreakdownModel
) => {
  const response = await httpClient.post<AdBreakdownResult>(
    getAdBreakdownResultQueryUrl(queryKey[1], ChartType.TABLE),
    queryKey[2]
  );
  if (response?.status === 'NOT_SET') throw new Error('Report is not ready');
  return normalizeResponse(response, {
    adsAccounts,
    breakdowns: model?.modelData?.config.breakdowns
  }).result;
};

const openPdfAndTrackFocus = (pdfPublicKey: string) =>
  new Promise<void>((resolve, reject) => {
    if (!pdfPublicKey) {
      reject(new Error('PDF public key is missing'));
      return;
    }
    let hasLostFocus = false;
    const cleanup = () => {
      window.removeEventListener('blur', onBlur);
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
    const onBlur = () => (hasLostFocus = true);
    const onFocus = () => {
      if (hasLostFocus) {
        cleanup();
        resolve();
      }
    };
    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible' && hasLostFocus) {
        cleanup();
        resolve();
      }
    };
    window.addEventListener('blur', onBlur);
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVisibilityChange);

    const timestamp = Date.now();
    fetch(`/api/pdf?publicKey=${pdfPublicKey}&timestamp=${timestamp}`)
      .then((response) => response.json())
      .then(({ url }) => {
        window.open(url, '_self');
      })
      .catch((error) => {
        cleanup();
        reject(error);
      });
  });

export const useExportToFile = ({
  id,
  published,
  publicKey
}: Pick<ContentItem, 'id' | 'published' | 'publicKey'>) => {
  const { contentItemsMap } = useContentItems();
  const contentItem = contentItemsMap.get(id);
  const { subscription } = useSubscription();
  const analytics = useAnalytics();
  const { paywallTrigger } = useContentItemsActionsContext();
  const publishReport = usePublishReportMutation(id, true);
  const unpublishReport = useUnpublishReportMutation(id);
  const model = useReportModel({ id, block: contentItem?.specs });
  const adsAccounts = useModelAdsAccounts(model.id);
  const { modelFieldsMap } = useModelFieldsByAdsAccounts(model.adsAccounts);
  const queryKey = useAdBreakdownQueryKey({
    id,
    specs: { ...model.modelData, pagination: { ...model.modelData.pagination, pageSize: 10000 } },
    selectedChart: ChartType.TABLE
  });

  const exportToCsv = useCallback(async () => {
    if (!subscription?.paid) {
      paywallTrigger(PAYWALL_TYPE.CSV);
      analytics.track('upgrade.paywall.csv', {
        currentSubscription: subscription?.type
      });
      return;
    }

    analytics.track('report.export', {
      type: 'csv',
      subscriptionType: subscription?.type,
      subscriptionStatus: subscription?.status
    });

    toast.promise(
      (async () => {
        await fetchData(queryKey, adsAccounts, model).then((data) => {
          createBlobAndDownload(
            unparse(
              transformData(
                data,
                modelFieldsMap,
                EXCLUDED_KEYS,
                model?.modelData?.config?.breakdown
              )
            ),
            'text/csv;charset=utf-8;',
            'csv'
          );
        });
      })(),
      {
        pending: 'Generating CSV...',
        success: 'CSV file is ready',
        error: 'Failed to generate CSV'
      }
    );
  }, [
    subscription?.paid,
    subscription?.type,
    paywallTrigger,
    analytics,
    queryKey,
    adsAccounts,
    model,
    modelFieldsMap
  ]);

  const exportToExcel = useCallback(async () => {
    if (!subscription?.paid) {
      paywallTrigger(PAYWALL_TYPE.XLSX);
      analytics.track('upgrade.paywall.xlsx', {
        currentSubscription: subscription?.type
      });
      return;
    }

    analytics.track('report.export', {
      type: 'xlsx',
      subscriptionType: subscription?.type,
      subscriptionStatus: subscription?.status
    });

    toast.promise(
      (async () => {
        await fetchData(queryKey, adsAccounts, model).then((data) => {
          const worksheet = XLSX.utils.json_to_sheet(
            transformData(data, modelFieldsMap, EXCLUDED_KEYS, model?.modelData?.config?.breakdown)
          );
          const workbook = XLSX.utils.book_new();
          XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
          createBlobAndDownload(
            XLSX.write(workbook, { bookType: 'xlsx', type: 'array' }),
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            'xlsx'
          );
        });
      })(),
      {
        pending: 'Generating Excel file...',
        success: 'Excel file is ready',
        error: 'Failed to generate Excel file'
      }
    );
  }, [
    subscription?.paid,
    subscription?.type,
    paywallTrigger,
    analytics,
    queryKey,
    adsAccounts,
    model,
    modelFieldsMap
  ]);

  const exportToPdf = useCallback(() => {
    if (!subscription?.paid) {
      paywallTrigger(PAYWALL_TYPE.PDF);
      analytics.track('upgrade.paywall.pdf', {
        currentSubscription: subscription?.type
      });
      return;
    }

    analytics.track('report.export', {
      type: 'pdf',
      subscriptionType: subscription?.type,
      subscriptionStatus: subscription?.status
    });

    toast.promise(
      (async () => {
        if (published && publicKey) {
          await openPdfAndTrackFocus(publicKey);
        } else {
          const { publicKey } = await publishReport.mutateAsync();
          await openPdfAndTrackFocus(publicKey);
          await unpublishReport.mutateAsync();
        }
      })(),
      {
        pending: `Preparing PDF... Don't leave the page`,
        success: 'PDF is ready',
        error: 'Failed to generate PDF'
      }
    );
  }, [
    analytics,
    paywallTrigger,
    publicKey,
    publishReport,
    published,
    subscription?.paid,
    subscription?.type,
    unpublishReport
  ]);

  return { exportToCsv, exportToExcel, exportToPdf };
};
