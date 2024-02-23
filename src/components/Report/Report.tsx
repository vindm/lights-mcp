'use client';
import React, { useCallback, useState } from 'react';
import { useIsSSR } from 'react-aria';
import type { AdsAccount } from '#/src/types/Workspace';
import type { ContentItem, ContentItemPublicKey } from '#/src/types/ContentItem';
import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { usePageMainSize } from '#/src/components/Page/PageLayout/PageMain';
import { useAdBreakdownModel } from '#/src/hooks/AdBreakdownModel/useAdBreakdownModel';
import { AdCreativesModal } from '#/src/components/AdCreative/AdCreativesModal';
import { ChartLayout } from '#/src/components/visualizations/ChartLayout';
import AdBreakdownReportSidebar from '../AdBreakdown/AdBreakdownReportSidebar';
import { ReportFilters } from './ReportFilters';
import { ReportVisualizations } from './ReportVisualizations';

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
      <div className='mt-10 flex items-start p-2m'>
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

      {width && breakdownModalData ? (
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
