'use client';
import { ExclamationCircleIcon } from '@heroicons/react/24/outline';
import React, { useCallback, useState } from 'react';
import { useIsSSR } from 'react-aria';
import { Alert, Progressbar, classNames } from '#/packages/ui';
import { useGetAdAccountsImportStatus } from '#/src/api/workspace';
import { AdCreativesModal } from '#/src/components/AdCreative/AdCreativesModal';
import { ReauthenticateButton } from '#/src/components/DataSources/DataSourceExpired';
import { usePageMainSize } from '#/src/components/Page/PageLayout/PageMain';
import { ChartLayout } from '#/src/components/visualizations/ChartLayout';
import { useAdBreakdownModel } from '#/src/hooks/AdBreakdownModel/useAdBreakdownModel';
import { useAdAccountsQuery } from '#/src/queries/useAdAccountsQuery';
import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import type { ContentItem, ContentItemPublicKey } from '#/src/types/ContentItem';
import type { AdsAccount } from '#/src/types/Workspace';
import { ReportFilters } from './ReportFilters';
import { ReportVisualizations } from './ReportVisualizations';
import AdBreakdownReportSidebar from '../AdBreakdown/AdBreakdownReportSidebar';

interface ReportProps {
  id: ContentItem['id'] | ContentItemPublicKey;
  block: AdBreakdownSpecs | undefined;
  updateFunction?: (data: any) => void;
  adAccounts?: AdsAccount[];
  disabled?: boolean;
  loading?: boolean;
}

const NOOP = () => null;

export const AccountInfo = (props) => {
  const { adsAccountId } = props;

  const { data: accounts } = useAdAccountsQuery();
  const adAccount = accounts?.find((acc) => acc.id === adsAccountId);

  const workAdAccountImportQuery = useGetAdAccountsImportStatus();
  const importResult = workAdAccountImportQuery.data?.find(
    (acc) => adsAccountId === acc.id
  )?.importResult;

  if (adAccount?.expiredSession) {
    return <AccountSessionExpiredInfo adAccount={adAccount} />;
  }
  // else if (!adAccount?.lastSync && importResult && !importResult.completed) {
  //   return <AccountImportingInfo adAccount={adAccount} importResult={importResult} />;
  // }
};

const AccountSessionExpiredInfo = (props) => {
  const { adAccount } = props;

  return (
    <Alert
      symbol={(props) => (
        <ExclamationCircleIcon {...props} className={classNames(props.className, 'mt-1')} />
      )}
      color={'neutral'}
    >
      <div className={'relative w-full flex flex-wrap gap-2 items-center justify-between'}>
        <p className={'text-sm'}>
          The <span className={'font-medium'}>{adAccount.adsAccountName}</span> ad account has an
          expired session. Please reauthenticate to ensure you access the latest data.
        </p>
        <div className={'flex items-center gap-2'}>
          <ReauthenticateButton adAccountId={adAccount.id} />
        </div>
      </div>
    </Alert>
  );
};

const AccountImportingInfo = (props) => {
  const { adAccount, importResult } = props;

  const percentage = Math.ceil((importResult?.percentage || 0) * 100);

  return (
    <Alert symbol={ExclamationCircleIcon} color={'neutral'}>
      <div className={'relative w-full flex flex-wrap gap-2 items-center justify-between'}>
        <p className={'text-sm'}>
          Data from the <span className={'font-medium'}>{adAccount.adsAccountName}</span> ad account
          is still importing into our Data Platform. Please wait a while as it takes some time to
          sync.
        </p>
        <div className={'flex items-center gap-2'}>
          <span className={'text-xs text-gray-700'}>Imported {percentage}%</span>
          <Progressbar className={'min-w-40'} percentage={percentage} />
        </div>
      </div>
    </Alert>
  );
};

export const Report: React.FC<ReportProps> = React.memo((props) => {
  const { id, block, loading, disabled, adAccounts, updateFunction = NOOP } = props;

  const model = useAdBreakdownModel(id, block, updateFunction);
  const modelData = model.modelData;

  const [breakdownModalData, setBreakdownModalData] = useState<any | null>(null);

  const [isMediaModalShown, setIsMediaModalShown] = useState(false);
  const [mediaModalData, setMediaModalData] = useState<any>(null);
  const openMediaModal = useCallback((data: any) => {
    setMediaModalData(data);
    setIsMediaModalShown(true);
  }, []);

  const isSSR = useIsSSR();
  const { width } = usePageMainSize();

  return (
    <div>
      <AccountInfo adsAccountId={modelData.config.adsAccountId} />
      <div className='mt-6 sm:mt-8 flex items-start p-2m'>
        <ReportFilters
          adAccounts={adAccounts}
          model={model}
          loading={loading}
          disabled={disabled}
        />
      </div>

      {width && !loading ? null : (
        <ChartLayout isLoading={true} isInitialLoading={isSSR} height={450} />
      )}

      {width ? (
        <AdBreakdownReportSidebar
          id={id}
          modelValue={modelData}
          disabled={disabled}
          data={breakdownModalData}
          maxWidth={width + 80}
          closeModal={() => setBreakdownModalData(null)}
        />
      ) : null}
      {width ? (
        <AdCreativesModal
          key={mediaModalData?.[modelData.config.breakdown]}
          model={model}
          show={Boolean(isMediaModalShown && modelData.config.adsAccountId)}
          disabled={disabled}
          adBreakdownData={mediaModalData}
          onClose={() => setIsMediaModalShown(false)}
        />
      ) : null}
      {width ? (
        <ReportVisualizations
          id={'report'}
          model={model}
          loading={loading}
          disabled={disabled}
          width={width}
          height={450}
          openData={setBreakdownModalData}
          openMedia={openMediaModal}
        />
      ) : null}
    </div>
  );
});
