import React, { useMemo } from 'react';
import { AdBreakdownModelValue } from '#/src/hooks/AdBreakdownModel';
import { Modal } from '#/src/components/Modal';
import { AdBreakdownTitle } from '#/src/components/AdBreakdown/AdBreakdownTitle';
import AdsCreatives from '#/src/components/AdCreative/AdsCreatives';

export const AdBreakdownReportCreativesModal: React.FC<{
  show: boolean;
  onClose: () => void;
  adData: any;
  modelData: AdBreakdownModelValue;
}> = (props) => {
  const { show, onClose, adData, modelData } = props;

  const items = useMemo(() => [adData], [adData]);

  return (
    <Modal
      show={show}
      noPadding
      absoluteHeader={false}
      title={<AdBreakdownTitle breakdown={modelData.breakdown} data={adData} />}
      onClose={onClose}
    >
      {show ? (
        <AdsCreatives
          items={items}
          countAdId={adData?.countAdId}
          adsAccountId={modelData.adsAccountId as string}
        />
      ) : null}
    </Modal>
  );
};
