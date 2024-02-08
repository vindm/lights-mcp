'use client';
import React, { useCallback, useState } from 'react';
import { ParentSize } from '@visx/responsive';
import { LoaderOverlay } from '#/packages/ui';
import type { AdsAccount } from '#/src/types/Workspace';
import type { ContentItem, ContentItemPublicKey } from '#/src/types/ContentItem';
import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { useAdBreakdownModel } from '#/src/hooks/AdBreakdownModel/useAdBreakdownModel';
import { AdCreativesModal } from '#/src/components/AdCreative/AdCreativesModal';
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

export const Report: React.FC<ReportProps> = (props) => {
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

  return (
    <div>
      <div className='mt-10 flex items-start p-2m gap-6'>
        <ReportFilters
          adAccounts={adAccounts}
          model={model}
          loading={loading}
          disabled={disabled}
        />
      </div>

      <ParentSize>
        {(parent) =>
          !parent.width ? (
            <div className={'flex flex-1 w-full h-[400px] relative'}>
              <LoaderOverlay
                isLoading={true}
                isInitialLoading={typeof window === 'undefined'}
                key={id}
                size={'large'}
              />
            </div>
          ) : (
            <>
              {breakdownModalData && (
                <AdBreakdownReportSidebar
                  id={id}
                  modelValue={modelData}
                  disabled={disabled}
                  data={breakdownModalData}
                  maxWidth={parent.width + 80}
                  closeModal={() => setBreakdownModalData(null)}
                />
              )}

              <AdCreativesModal
                key={mediaModalData?.[modelData.config.breakdown]}
                model={model}
                show={Boolean(isMediaModalShown && modelData.config.adsAccountId)}
                disabled={disabled}
                adBreakdownData={mediaModalData}
                onClose={() => setIsMediaModalShown(false)}
              />

              <ReportVisualizations
                model={model}
                loading={loading}
                disabled={disabled}
                width={parent.width}
                height={450}
                openData={setBreakdownModalData}
                openMedia={openMediaModal}
              />
            </>
          )
        }
      </ParentSize>
    </div>
  );
};
