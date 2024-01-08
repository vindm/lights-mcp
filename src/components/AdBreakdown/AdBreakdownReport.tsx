import React, { useCallback, useState } from 'react';
import { ParentSize } from '@visx/responsive';
import { AdBreakdownModel } from '#/src/hooks/AdBreakdownModel';
import { ReportVisualizations } from '#/src/components/Report/ReportVisualizations';
import { AdCreativesModal } from '#/src/components/AdCreative/AdCreativesModal';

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
        key={mediaModalData?.[modelData.breakdown]}
        show={Boolean(isMediaModalShown && modelData.adsAccountId)}
        model={model}
        adBreakdownData={mediaModalData}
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
