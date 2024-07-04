import React, { useCallback, useContext, useState } from 'react';
import { AdCreativesModal } from '#/src/components/AdCreative/AdCreativesModal';
import { PageMainSizeContext } from '#/src/components/Page/PageLayout/PageMain';
import { ReportVisualizations } from '#/src/components/Report/ReportVisualizations';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';

export const AdBreakdownReport: React.FC<{
  model: AdBreakdownModel;
  disabled?: boolean;
  countAdId?: number;
}> = (props) => {
  const { model, disabled, countAdId } = props;
  const modelData = model.modelData;

  const { width } = useContext(PageMainSizeContext);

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

      <ReportVisualizations
        id={'breakdown-report'}
        model={model}
        disabled={disabled}
        countAdId={countAdId}
        width={width}
        height={450}
        openMedia={openMediaModal}
      />
    </div>
  );
};
