import React from 'react';
import { AdBreakdownModelValue } from '#/src/hooks/AdBreakdownModel';
import { useAdsCreatives } from '#/src/components/AdCreative/useAdsCreatives';
import { Modal } from '#/src/components/Modal';
import { AdBreakdownTitle } from '#/src/components/AdBreakdown/AdBreakdownTitle';
import AdsCreatives from '#/src/components/AdCreative/AdsCreatives';

export const ReportCreativesModal: React.FC<{
  show: boolean;
  onClose: () => void;
  adBreakdownData: any;
  modelData: AdBreakdownModelValue;
}> = (props) => {
  const { show, onClose, adBreakdownData, modelData } = props;

  return (
    <Modal
      noPadding
      size={adBreakdownData?.countAdId > 1 ? 'xl' : 'md'}
      absoluteHeader={false}
      show={show}
      onClose={onClose}
      title={<AdBreakdownTitle data={adBreakdownData} breakdown={modelData.breakdown} />}
    >
      <ReportCreatives modelData={show ? modelData : null} adBreakdownData={adBreakdownData} />
    </Modal>
  );
};

const ReportCreatives: React.FC<{
  adBreakdownData: any;
  modelData: AdBreakdownModelValue | null;
}> = (props) => {
  const { adBreakdownData, modelData } = props;

  const { items } = useAdsCreatives({
    data: adBreakdownData,
    modelData: modelData
  });

  return (
    <AdsCreatives
      items={items}
      countAdId={adBreakdownData.countAdId}
      adsAccountId={modelData?.adsAccountId as string}
    />
  );
};
