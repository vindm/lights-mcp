import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AD_ID_BY_PLATFORM } from '#/packages/ads-account/constants/Platform';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ModelFieldGroupName } from '#/packages/model-field/types/ModelField';
import { AdDetails } from '#/src/components/AdCreativeInsights/AdDetails';
import { AdMetrics } from '#/src/components/AdCreativeInsights/AdMetrics';
import { useModelAdsAccounts } from '#/src/hooks/AdBreakdownModel/useModelAdsAccount';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import type { AdCreative, AdCreativeAsset } from '#/src/types/AdCreative';

export const AdCreativeInsights: React.FC<{
  ad?: AdCreative;
  adsAccount?: AdsAccount;
  asset?: AdCreativeAsset;
  model: AdBreakdownModel;
  disabled?: boolean;
  isLoading?: boolean;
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
const Section = (props) => (
  <section>
    <header
      className={'text-[10px] font-medium text-gray-400 mt-2 leading-6 uppercase tracking-widest'}
    >
      {props.title}
    </header>
    <div className={'divide-y divide-gray-100'}>{props.children}</div>
  </section>
);
