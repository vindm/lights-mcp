import React, { memo } from 'react';
import type { AdBreakdownModel } from '#/packages/model/types/AdBreakdownModel';
import { Modal } from '#/packages/ui';
import { AdBreakdownTitle } from '#/src/components/AdBreakdown/AdBreakdownTitle';
import { AdCreatives } from './AdCreatives';

export const AdCreativesModal: React.FC<{
  show: boolean;
  disabled?: boolean;
  model: AdBreakdownModel;
  adBreakdownData: any;
  onClose: () => void;
}> = memo((props) => {
  const { disabled, show, model, adBreakdownData, onClose } = props;
  const { modelData } = model;

  return (
    <Modal
      noPadding
      overflowHidden
      size={'6xl'}
      show={show}
      title={
        adBreakdownData ? (
          <AdBreakdownTitle
            data={adBreakdownData}
            columns={modelData.columns}
            breakdowns={modelData.config.breakdowns}
            adsAccounts={model.adsAccounts}
          />
        ) : null
      }
      onClose={onClose}
    >
      {adBreakdownData ? (
        <AdCreatives
          id={model.id}
          disabled={disabled}
          adsAccounts={model.adsAccounts}
          modelData={modelData}
          adBreakdownData={adBreakdownData}
          countAdId={adBreakdownData?.countAdId || 0}
        />
      ) : null}
    </Modal>
  );
});
