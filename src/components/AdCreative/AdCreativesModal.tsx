import React from 'react';
import { Modal } from '#/packages/ui';
import { AdBreakdownTitle } from '#/src/components/AdBreakdown/AdBreakdownTitle';
import { AdCreatives } from './AdCreatives';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';

export const AdCreativesModal: React.FC<{
  show: boolean;
  onClose: () => void;
  model: AdBreakdownModel;
  adBreakdownData: any;
}> = (props) => {
  const { show, onClose, adBreakdownData, model } = props;
  const modelData = model.modelData;

  return (
    <Modal
      noPadding
      overflowHidden
      size={'6xl'}
      show={show}
      absoluteHeader={false}
      title={
        adBreakdownData ? (
          <AdBreakdownTitle data={adBreakdownData} breakdown={modelData.config.breakdown} />
        ) : null
      }
      onClose={onClose}
    >
      {adBreakdownData ? (
        <AdCreatives
          modelData={modelData}
          adBreakdownData={adBreakdownData}
          countAdId={adBreakdownData?.countAdId || 0}
        />
      ) : null}
    </Modal>
  );
};
