'use client';
import React, { useCallback, useEffect, useState } from 'react';
import { useIsSSR } from 'react-aria';
import { useWhyDidYouUpdate } from '#/packages/ui';
import { AdCreativesModal } from '#/src/components/AdCreative/AdCreativesModal';
import { usePageMainSize } from '#/src/components/Page/PageLayout/usePageMainSize';
import { ReportAccountInfo } from '#/src/components/Report/ReportAccountInfo';
import { ChartLayout } from '#/src/components/visualizations/Chart/ChartLayout';
import { useAdBreakdownModel } from '#/src/hooks/AdBreakdownModel/useAdBreakdownModel';
import type { AdBreakdownModel, AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { AdsAccount } from '#/src/types/AdsAccount';
import type { ContentItem, ContentItemPublicKey } from '#/src/types/ContentItem';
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

export const Report: React.FC<ReportProps> = React.memo((props) => {
  console.log('render Report Content');
  useWhyDidYouUpdate('Report Content', props);

  const { id, block, loading, disabled, adAccounts, updateFunction = NOOP } = props;

  const isSSR = useIsSSR();
  const { width } = usePageMainSize();

  const model = useAdBreakdownModel(id, block, updateFunction);

  const modelData = model.modelData;
  const breakdown = modelData.config.breakdown;
  const adsAccountId = modelData.config.adsAccountId;

  const [breakdownModalData, setBreakdownModalData] = useState<any | null>(null);

  const [isMediaModalShown, setIsMediaModalShown] = useState(false);
  const [mediaModalData, setMediaModalData] = useState<any>(null);
  const openMediaModal = useCallback((data: any) => {
    setMediaModalData(data);
    setIsMediaModalShown(true);
  }, []);

  const hideCreativeModal = useCallback(() => setIsMediaModalShown(false), []);
  const hideBreakdownModal = useCallback(() => setBreakdownModalData(null), []);

  return (
    <div>
      <ReportAccountInfo adsAccountId={adsAccountId} />
      <div className='mt-6 sm:mt-8 flex items-start p-2m'>
        <ReportFilters
          adAccounts={adAccounts}
          model={model}
          loading={loading}
          disabled={disabled}
        />
      </div>

      {width && !loading ? null : (
        <ChartLayout
          isLoading={true}
          isInitialLoading={isSSR}
          width={width}
          height={450}
          style={{ width: '100%' }}
          adsAccount={model.adsAccount}
        />
      )}

      {width ? (
        <AdBreakdownReportSidebar
          id={id}
          model={model}
          disabled={disabled}
          data={breakdownModalData}
          maxWidth={width + 80}
          closeModal={hideBreakdownModal}
        />
      ) : null}
      {width ? (
        <AdCreativesModal
          key={mediaModalData?.[breakdown]}
          model={model}
          show={Boolean(isMediaModalShown && adsAccountId)}
          disabled={disabled}
          adBreakdownData={mediaModalData}
          onClose={hideCreativeModal}
        />
      ) : null}
      {width ? (
        <ReportVisualizations
          id={'report'}
          key={model.id}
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
