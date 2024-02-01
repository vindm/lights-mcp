'use client';
import React, { useCallback, useEffect, useState } from 'react';
import { ParentSize } from '@visx/responsive';
import { AdsAccount } from '#/src/types/Workspace';
import { useAdBreakdownModel } from '../../hooks/AdBreakdownModel/useAdBreakdownModel';
import AdBreakdownReportSidebar from '../AdBreakdown/AdBreakdownReportSidebar';
import { ReportFilters } from '#/src/components/Report/ReportFilters';
import { ReportVisualizations } from '#/src/components/Report/ReportVisualizations';
import { AdCreativesModal } from '#/src/components/AdCreative/AdCreativesModal';
import { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { Loader, useWhyDidYouUpdate } from '#/packages/ui';
import { ContentItem } from '#/src/types/ContentItem';

interface ReportProps {
  id?: ContentItem['id'];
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

  console.log('Report data', block);
  console.log('Model value', modelData);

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
            <div className={'flex flex-1 w-full h-[400px]'}>
              <Loader key={id} size={'large'} />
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
                id={id}
                key={mediaModalData?.[modelData.config.breakdown]}
                show={Boolean(isMediaModalShown && modelData.config.adsAccountId)}
                model={model}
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
