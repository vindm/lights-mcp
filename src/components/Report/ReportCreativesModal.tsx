import React, { useState } from 'react';
import classNames from '#/src/utils/classNames';
import { AdBreakdownModel } from '#/src/hooks/AdBreakdownModel';
import { useAdsCreatives } from '#/src/components/AdCreative/useAdsCreatives';
import { Modal } from '#/src/components/Modal';
import { AdBreakdownTitle } from '#/src/components/AdBreakdown/AdBreakdownTitle';
import AdsCreatives from '#/src/components/AdCreative/AdsCreatives';
import { useBriefQuery } from '#/src/components/AdCreative/Brief/useBriefQuery';
import { Brief } from '#/src/components/AdCreative/Brief/Brief';
import Tabs from '#/src/components/Tabs';
import { Button } from '#/src/components/Button';
import { ModelFields, useGetModelFields } from '#/src/api/datamodel';
import { ChartType } from '#/src/types/ChartType';
import { getLabelForBar } from '#/src/components/visualizations/BarChart/utils';

enum Views {
  INSIGHTS = 'insights',
  BRIEF = 'brief'
}

export const ReportCreativesModal: React.FC<{
  show: boolean;
  onClose: () => void;
  adBreakdownData: any;
  model: AdBreakdownModel;
}> = (props) => {
  const { show, onClose, adBreakdownData, model } = props;

  const modelData = model.modelData;

  const { items, model: detailedModel } = useAdsCreatives({
    data: adBreakdownData,
    modelData: modelData
  });

  const [ad, setAd] = useState(items?.[0]);
  const [asset, setAsset] = useState(null);

  const [tab, setTab] = useState(Views.INSIGHTS);

  const [briefAsset, setBriefAsset] = useState(null);

  const query = useBriefQuery({
    ad: ad,
    asset: briefAsset
  });

  const { data: brief, isLoading: isBriefLoading, isStale: isBriefStale } = query;

  return (
    <Modal
      noPadding
      size={adBreakdownData?.countAdId > 1 ? '6xl' : '5xl'}
      absoluteHeader={false}
      show={show}
      onClose={onClose}
      title={<AdBreakdownTitle data={adBreakdownData} breakdown={modelData.breakdown} />}
    >
      <div className={classNames('flex items-stretch border-t border-neutral-2 mt-6 relative')}>
        <div className={'min-h-25 flex-1 border-r border-neutral-2'}>
          <AdsCreatives
            items={items}
            countAdId={adBreakdownData?.countAdId}
            adsAccountId={show ? (modelData?.adsAccountId as string) : ''}
            onAdChange={setAd}
            onAssetChange={setAsset}
          />
        </div>

        <div className={'relative flex-1'}>
          <div className={'absolute inset-0 overflow-y-auto'}>
            <div className={''}>
              <Tabs
                items={[
                  { name: 'Insights', key: Views.INSIGHTS },
                  { name: 'Brief', key: Views.BRIEF }
                ]}
                current={tab}
                setCurrent={setTab}
              />
            </div>

            {tab === Views.BRIEF ? (
              <div>
                {brief ? <Brief brief={brief} /> : null}
                <div className={'flex items-center justify-center mt-8 mb-8'}>
                  <Button
                    color={brief ? 'secondary' : 'primary'}
                    isLoading={isBriefLoading && !isBriefStale}
                    onClick={() => setBriefAsset(asset)}
                  >
                    {brief ? 'Regenerate' : 'Generate creative brief'}
                  </Button>
                </div>
              </div>
            ) : null}

            {tab === Views.INSIGHTS ? <Insights ad={ad} model={detailedModel} /> : null}
          </div>
        </div>
      </div>
    </Modal>
  );
};

const Insights = (props) => {
  const { ad, model } = props;

  const { data: modelFields } = useGetModelFields(model.modelData.adsAccountId);

  const detailsKeys = Object.keys(ad || {}).filter((key) =>
    ['adId', 'adName', 'adsetName', 'campaignName', 'facebookPageName', 'landingPage'].includes(key)
  );

  const metricsKeys = model.modelData.vizMeasurements[ChartType.TABLE];

  if (!modelFields || !ad) {
    return 'loading';
  }

  return (
    <div>
      <MetricsSection title={'Details'}>
        <MetricsList
          items={detailsKeys.map((key) => ({
            key,
            value: ad[key]
          }))}
          modelFields={modelFields}
        />
      </MetricsSection>
      <MetricsSection title={'Performance'}>
        <MetricsList
          items={metricsKeys.map((key) => ({
            key,
            value: ad[key]
          }))}
          modelFields={modelFields}
        />
      </MetricsSection>
    </div>
  );
};

const MetricsSection = (props) => (
  <div className={'flex flex-col p-6 gap-y-2'}>
    <h3 className={'font-medium text-gray-900 text-sm'}>{props.title}</h3>
    <div>{props.children}</div>
  </div>
);

const MetricsList: React.FC<{
  items: { key: string; value: any }[];
  modelFields: ModelFields[];
}> = (props) => {
  const { items, modelFields } = props;

  return (
    <div className={'flex flex-col gap-y-2'}>
      {items.map((item) => {
        const field = modelFields?.find((it) => it.propertyName === item.key);

        return field ? (
          <div key={item.key} className={'flex items-center gap-x-4 justify-between'}>
            <span className={'text-sm text-gray-500 whitespace-nowrap'}>
              {(field?.name || item.key) as React.ReactNode}
            </span>
            <span className={'text-sm  ml-3 truncate'}>{getLabelForBar(item, modelFields)}</span>
          </div>
        ) : null;
      })}
    </div>
  );
};
