import React, { useCallback, useState } from 'react';
import { ParentSize } from '@visx/responsive';
import { AdBreakdownModel } from '#/src/hooks/AdBreakdownModel';
import { ReportVisualizations } from '#/src/components/Report/ReportVisualizations';
import { AdBreakdownReportCreativesModal } from './AdBreakdownReportCreativesModal';

export const AdBreakdownReport: React.FC<{
  model: AdBreakdownModel;
  disabled?: boolean;
  countAdId?: number;
}> = (props) => {
  const { model, disabled, countAdId } = props;
  const modelData = model.modelData;

  const [isMediaModalShown, setIsMediaModalShown] = useState(false);
  const [mediaModalData, setMediaModalData] = useState<any>(null);
  const openMediaModal = useCallback((data: any) => {
    setMediaModalData(data);
    setIsMediaModalShown(true);
  }, []);

  return (
    <div>
      <AdBreakdownReportCreativesModal
        show={isMediaModalShown}
        adData={mediaModalData}
        modelData={modelData}
        onClose={() => setIsMediaModalShown(false)}
      />

      <ParentSize>
        {(parent) => (
          <ReportVisualizations
            model={model}
            countAdId={countAdId}
            width={parent.width}
            height={450}
            disabled={disabled}
            openMedia={openMediaModal}
          />
        )}
      </ParentSize>
    </div>
  );
};
