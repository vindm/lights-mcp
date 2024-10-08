import React from 'react';
import { useModelFields } from '#/packages/model-fields/hooks/useModelFields';
import { Modal } from '#/packages/ui';
import { AdBreakdownTitle } from '#/src/components/AdBreakdown/AdBreakdownTitle';
import type { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { AdCreatives } from './AdCreatives';

export const AdCreativesModal: React.FC<{
  show: boolean;
  disabled?: boolean;
  model: AdBreakdownModel;
  adBreakdownData: any;
  onClose: () => void;
}> = (props) => {
  const { disabled, show, model, adBreakdownData, onClose } = props;
  const { modelData } = model;

  const { modelFieldsMap } = useModelFields(modelData.config.adsAccountId);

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
            breakDownField={modelFieldsMap?.get(modelData.config.breakdown)}
          />
        ) : null
      }
      onClose={onClose}
    >
      {adBreakdownData ? (
        <AdCreatives
          id={model.id}
          disabled={disabled}
          adsAccount={model.adsAccount}
          modelData={modelData}
          adBreakdownData={adBreakdownData}
          countAdId={adBreakdownData?.countAdId || 0}
        />
      ) : null}
    </Modal>
  );
};
