import React from 'react';
import { Modal } from '#/packages/ui';
import type { ContentItem } from '#/src/types/ContentItem';
import type { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { AdBreakdownTitle } from '#/src/components/AdBreakdown/AdBreakdownTitle';
import { AdCreatives } from './AdCreatives';

export const AdCreativesModal: React.FC<{
  id?: ContentItem['id'];
  show: boolean;
  onClose: () => void;
  model: AdBreakdownModel;
  adBreakdownData: any;
}> = (props) => {
  const { id, show, model, adBreakdownData, onClose } = props;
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
          id={id}
          modelData={modelData}
          adBreakdownData={adBreakdownData}
          countAdId={adBreakdownData?.countAdId || 0}
        />
      ) : null}
    </Modal>
  );
};
