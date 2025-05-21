import { ParentSize } from '@visx/responsive';
import React, { memo, useCallback, useState } from 'react';
import { AdCreativesModal } from '#/packages/ad-creative/components/AdCreativesModal';
import { AdBreakdownModel } from '#/packages/model/types/AdBreakdownModel';
import { ReportVisualizations } from '#/src/components/Report/ReportVisualizations';
import { buildDataAxisKey } from '#/src/components/visualizations/utils';

export const AdBreakdownReport: React.FC<{
  model: AdBreakdownModel;
  disabled?: boolean;
  countAdId?: number;
}> = memo((props) => {
  const { model, disabled, countAdId } = props;
  const modelData = model.modelData;

  const [isMediaModalShown, setIsMediaModalShown] = useState(false);
  const [mediaModalData, setMediaModalData] = useState<any>(null);
  const openMediaModal = useCallback((data: any) => {
    setMediaModalData(data);
    setIsMediaModalShown(true);
  }, []);

  const closeModal = useCallback(() => setIsMediaModalShown(false), []);

  return (
    <div className={'flex-1'}>
      <AdCreativesModal
        key={buildDataAxisKey(mediaModalData, modelData.config.breakdowns)}
        model={model}
        show={Boolean(isMediaModalShown && modelData.config.adsAccountIds?.length)}
        disabled={disabled}
        adBreakdownData={mediaModalData}
        onClose={closeModal}
      />

      <ParentSize className={'flex flex-col w-full'}>
        {({ width }) => {
          return (
            <ReportVisualizations
              id={'breakdown-report'}
              model={model}
              disabled={disabled}
              countAdId={countAdId}
              width={width}
              openMedia={openMediaModal}
            />
          );
        }}
      </ParentSize>
    </div>
  );
});
