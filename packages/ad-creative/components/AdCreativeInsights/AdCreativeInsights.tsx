import React, { useEffect, useRef, useState } from 'react';
import { AdDetails } from '#/packages/ad-creative/components/AdCreativeInsights/AdDetails';
import { AdMetrics } from '#/packages/ad-creative/components/AdCreativeInsights/AdMetrics';
import type { AdCreative, AdCreativeAsset } from '#/packages/ad-creative/types/AdCreative';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { AdBreakdownModel } from '#/packages/model/types/AdBreakdownModel';
import { ModelFieldGroupName } from '#/packages/model-field/types/ModelField';

export const AdCreativeInsights: React.FC<{
  ad?: AdCreative;
  adsAccount?: AdsAccount;
  asset?: AdCreativeAsset;
  model: AdBreakdownModel;
  disabled?: boolean;
  isLoading?: boolean;
  idAttr: string;
}> = (props) => {
  const { ad, idAttr, adsAccount, asset, model, disabled } = props;

  const ref = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(ModelFieldGroupName.CHANNEL_DIMENSION);

  useEffect(() => {
    ref.current?.scrollIntoView();
  }, [expanded]);

  return (
    <div className={'px-6 pb-6 py-2 space-y-4'} ref={ref}>
      <Section title={'Dimensions'}>
        <AdDetails
          ad={ad}
          adsAccount={adsAccount}
          asset={asset}
          id={model.id}
          idAttr={idAttr}
          modelConfig={model.modelData.config}
          disabled={Boolean(disabled)}
          expanded={expanded}
          setExpanded={setExpanded}
          exclude={['creativeAge']}
        />
      </Section>
      <Section title={'Metrics'}>
        <AdMetrics
          ad={ad}
          model={model}
          disabled={disabled}
          expanded={expanded}
          setExpanded={setExpanded}
          exclude={[
            'headlineClicks',
            'headlineClicksRate',
            'costPerHeadlineClick',
            'headlineImpressions'
          ]}
        />
      </Section>
    </div>
  );
};
const Section = (props: { title: string; children: React.ReactNode }) => (
  <section>
    <header
      className={'text-[10px] font-medium text-gray-400 mt-2 leading-6 uppercase tracking-widest'}
    >
      {props.title}
    </header>
    <div className={'divide-y divide-gray-100'}>{props.children}</div>
  </section>
);
