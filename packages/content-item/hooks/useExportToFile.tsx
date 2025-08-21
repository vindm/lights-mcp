import { saveAs } from 'file-saver';
import { unparse } from 'papaparse';
import { useCallback } from 'react';
import { toast } from 'react-toastify';
import * as XLSX from 'xlsx';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useAnalytics } from '#/packages/analytics';
import { AdBreakdownResultQueryKey } from '#/packages/answer/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryKey';
import { getAdBreakdownResultQueryUrl } from '#/packages/answer/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryUrl';
import { useAdBreakdownQueryKey } from '#/packages/answer/queries/useAdBreakdownResultQuery/useAdBreakdownResultQuery';
import {
  AdBreakdownResult,
  AdBreakdownResultStatus,
  QueryResultItem
} from '#/packages/answer/types/AdBreakdownResult';
import { useModelAdsAccounts } from '#/packages/model/hooks/AdBreakdownModel/useModelAdsAccount';
import { ChartType } from '#/packages/model/types/ChartType';
import { useModelFieldsByAdsAccounts } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ModelFieldsMap } from '#/packages/model-field/types/ModelFieldsMap';
import { normalizeResponse } from '#/packages/model-field/utils/normalizeResponse';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import { PAYWALL_TYPE } from '#/packages/subscription/types/Checkout';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useNavigationDefender } from '#/src/libs/session/enhancers/NavigationDefender';
import { sanitizeFilename } from '#/src/utils/sanitizeFilename';
import { useContentItems } from './useContentItems';
import { useContentItemsActionsContext } from '../components/ContentItemActionsProvider';
import { useReportContext } from '../components/ReportContextProvider';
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
  breakdowns?: Breakdown[] | null
) =>
  data.map((item: { [s: string]: unknown } | ArrayLike<unknown>) => {
    const filteredEntries = Object.entries(item)
      .filter(([key]) => !exclude.has(key))
      .sort(([keyA], [keyB]) =>
        breakdowns?.includes(keyA as Breakdown)
          ? -1
          : breakdowns?.includes(keyB as Breakdown)
            ? 1
            : 0
      );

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
  breakdowns?: Breakdown[]
) => {
  const response = await httpClient.post<AdBreakdownResult>(
    getAdBreakdownResultQueryUrl(ChartType.TABLE),
    queryKey[2]
  );
  if (response?.status === AdBreakdownResultStatus.NOT_SET) throw new Error('Report is not ready');
  return normalizeResponse(response, {
    adsAccounts,
    breakdowns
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
  const analytics = useAnalytics();
  const { subscription } = useSubscription();
  const { contentItemsMap } = useContentItems();
  const { isBlocked, promptForNavigation } = useNavigationDefender();
  const { saveDataWithAnalytics } = useReportContext();
  const { paywallTrigger } = useContentItemsActionsContext();
  const publishReport = usePublishReportMutation(id, true);
  const unpublishReport = useUnpublishReportMutation(id);

  const contentItem = contentItemsMap.get(id) as ContentItem;
  const breakdowns = contentItem?.specs?.config?.breakdowns;
  const adsAccounts = useModelAdsAccounts(id);

  const { modelFieldsMap } = useModelFieldsByAdsAccounts(
    useModelAdsAccounts(id, contentItem?.specs?.config?.adsAccountIds)
  );

  const queryKey = useAdBreakdownQueryKey({
    id,
    specs: {
      ...contentItem?.specs,
      pagination: { pageNumber: 0, pageSize: 10000 }
    },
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

    const exportFn = () => {
      analytics.track('report.export', {
        type: 'csv',
        subscriptionType: subscription?.type,
        subscriptionStatus: subscription?.status
      });

      toast.promise(
        (async () => {
          await fetchData(queryKey, adsAccounts, breakdowns).then((data) => {
            createBlobAndDownload(
              unparse(transformData(data, modelFieldsMap, EXCLUDED_KEYS, breakdowns)),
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
    };

    if (isBlocked) {
      promptForNavigation(null, {
        description: `You are trying to export a report with unsaved changes. Please save it first.`,
        buttonText: 'Save and export to CSV',
        onConfirm: () => {
          saveDataWithAnalytics({
            onSuccess: exportFn
          });
        },
        buttonProps: {
          color: 'primary'
        }
      });

      return;
    }

    exportFn();
  }, [
    subscription,
    isBlocked,
    paywallTrigger,
    analytics,
    queryKey,
    adsAccounts,
    breakdowns,
    modelFieldsMap,
    promptForNavigation,
    saveDataWithAnalytics
  ]);

  const exportToExcel = useCallback(async () => {
    if (!subscription?.paid) {
      paywallTrigger(PAYWALL_TYPE.XLSX);
      analytics.track('upgrade.paywall.xlsx', {
        currentSubscription: subscription?.type
      });
      return;
    }

    const exportFn = () => {
      analytics.track('report.export', {
        type: 'xlsx',
        subscriptionType: subscription?.type,
        subscriptionStatus: subscription?.status
      });

      toast.promise(
        (async () => {
          await fetchData(queryKey, adsAccounts, breakdowns).then((data) => {
            const worksheet = XLSX.utils.json_to_sheet(
              transformData(data, modelFieldsMap, EXCLUDED_KEYS, breakdowns)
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
    };

    if (isBlocked) {
      promptForNavigation(null, {
        description: `You are trying to export a report with unsaved changes. Please save it first.`,
        buttonText: 'Save and export to Excel',
        onConfirm: () => {
          saveDataWithAnalytics({
            onSuccess: exportFn
          });
        },
        buttonProps: {
          color: 'primary'
        }
      });

      return;
    }

    exportFn();
  }, [
    subscription,
    isBlocked,
    paywallTrigger,
    analytics,
    queryKey,
    adsAccounts,
    breakdowns,
    modelFieldsMap,
    promptForNavigation,
    saveDataWithAnalytics
  ]);

  const exportToPdf = useCallback(() => {
    if (!subscription?.paid) {
      paywallTrigger(PAYWALL_TYPE.PDF);
      analytics.track('upgrade.paywall.pdf', {
        currentSubscription: subscription?.type
      });
      return;
    }

    const exportFn = () => {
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
    };

    if (isBlocked) {
      promptForNavigation(null, {
        description: `You are trying to export a report with unsaved changes. Please save it first.`,
        buttonText: 'Save and export to PDF',
        onConfirm: () => {
          saveDataWithAnalytics({
            onSuccess: exportFn
          });
        },
        buttonProps: {
          color: 'primary'
        }
      });

      return;
    }

    exportFn();
  }, [
    analytics,
    isBlocked,
    paywallTrigger,
    promptForNavigation,
    publicKey,
    publishReport,
    published,
    saveDataWithAnalytics,
    subscription,
    unpublishReport
  ]);

  return { exportToCsv, exportToExcel, exportToPdf };
};
