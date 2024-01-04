'use client';
import React, { useCallback, useEffect, useState } from 'react';
import { ParentSize } from '@visx/responsive';
import { AdsAccount } from '#/src/types/Workspace';
import { AdBreakdownModelValue, useAdBreakdownModel } from '../../hooks/AdBreakdownModel';
import AdBreakdownReportSidebar from '../AdBreakdown/AdBreakdownReportSidebar';
import { ReportFilters } from '#/src/components/Report/ReportFilters';
import { ReportVisualizations } from '#/src/components/Report/ReportVisualizations';
import { ReportCreativesModal } from '#/src/components/Report/ReportCreativesModal';
import { ChartType } from '#/src/types/ChartType';
import { useSearchParams } from 'next/navigation';

interface ReportProps {
  block: AdBreakdownModelValue;
  chart: ChartType;
  updateFunction?: (data: any) => void;
  adAccounts?: AdsAccount[];
  disabled?: boolean;
  onChartChange: (chart: ChartType) => void;
}

const NOOP = () => null;

enum ChartParams {
  bar = ChartType.BAR,
  line = ChartType.LINE,
  gallery = ChartType.GALLERY
}

export const Report: React.FC<ReportProps> = (props) => {
  const {
    block,
    chart = ChartType.BAR,
    disabled,
    adAccounts,
    updateFunction = NOOP,
    onChartChange
  } = props;

  const model = useAdBreakdownModel(block, chart, updateFunction);
  const modelData = model.modelData;

  useEffect(() => {
    if (chart !== modelData?.selectedChartType) {
      onChartChange(modelData?.selectedChartType);
    }
  }, [chart, modelData?.selectedChartType]);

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
        <ReportFilters adAccounts={adAccounts} model={model} disabled={disabled} />
      </div>

      <ParentSize>
        {(parent) =>
          !parent.width ? null : (
            <>
              {breakdownModalData && (
                <AdBreakdownReportSidebar
                  modelValue={modelData}
                  disabled={disabled}
                  data={breakdownModalData}
                  maxWidth={parent.width + 80}
                  closeModal={() => setBreakdownModalData(null)}
                />
              )}

              <ReportCreativesModal
                show={Boolean(isMediaModalShown && modelData.adsAccountId)}
                modelData={modelData}
                adBreakdownData={mediaModalData}
                onClose={() => setIsMediaModalShown(false)}
              />

              <ReportVisualizations
                model={model}
                width={parent.width}
                height={450}
                disabled={disabled}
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
