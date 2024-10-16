import { ParentSize } from '@visx/responsive';
import React, { useCallback, useState } from 'react';
import { AdCreativesModal } from '#/src/components/AdCreative/AdCreativesModal';
import { ReportVisualizations } from '#/src/components/Report/ReportVisualizations';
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
        show={Boolean(isMediaModalShown && modelData.config.adsAccountIds?.length)}
        disabled={disabled}
        adBreakdownData={mediaModalData}
        onClose={() => setIsMediaModalShown(false)}
      />

      <ParentSize className={'w-full'}>
        {({ width }) => {
          return (
            <ReportVisualizations
              id={'breakdown-report'}
              model={model}
              disabled={disabled}
              countAdId={countAdId}
              width={width}
              height={450}
              openMedia={openMediaModal}
            />
          );
        }}
      </ParentSize>
    </div>
  );
};
