import React, { useCallback, useState } from 'react';
import { ParentSize } from '@visx/responsive';
import { ReportVisualizations } from '#/src/components/Report/ReportVisualizations';
import { AdCreativesModal } from '#/src/components/AdCreative/AdCreativesModal';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';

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
      <AdCreativesModal
        key={mediaModalData?.[modelData.config.breakdown]}
        model={model}
        show={Boolean(isMediaModalShown && modelData.config.adsAccountId)}
        disabled={disabled}
        adBreakdownData={mediaModalData}
        onClose={() => setIsMediaModalShown(false)}
      />

      <ParentSize>
        {(parent) => (
          <ReportVisualizations
            model={model}
            disabled={disabled}
            countAdId={countAdId}
            width={parent.width}
            height={450}
            openMedia={openMediaModal}
          />
        )}
      </ParentSize>
    </div>
  );
};
