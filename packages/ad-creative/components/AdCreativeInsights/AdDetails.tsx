import React, { memo, useMemo } from 'react';
import { buildInsightItem } from '#/packages/ad-creative/components/AdCreativeInsights/buildInsightItem';
import { generatePlaceholderItemsGroup } from '#/packages/ad-creative/components/AdCreativeInsights/generatePlaceholderItemsGroup';
import { useDimensionsSectionData } from '#/packages/ad-creative/hooks/useDimensionsSectionData';
import {
  getSortByGroupName,
  useDimensionsSections
} from '#/packages/ad-creative/hooks/useDimensionsSections';
import type { AdCreative, AdCreativeAsset } from '#/packages/ad-creative/types/AdCreative';
import { AD_ID_BY_PLATFORM } from '#/packages/ads-account/constants/Platform';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import type { AdBreakdownModel } from '#/packages/model/types/AdBreakdownModel';
import { AdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import { useModelFieldsByAdsAccounts } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ModelFieldGroupName } from '#/packages/model-field/types/ModelField';
import { isChannelDimension } from '#/packages/model-field/utils';
import { ErrorMessage } from '#/src/components/ErrorMessage';
import { InsightsMetricsList } from './InsightsMetricsList';
import { InsightsSection } from './InsightsSection';

export const AdDetails: React.FC<{
  ad?: AdCreative;
  adsAccount?: AdsAccount;
  asset?: AdCreativeAsset;
  id: AdBreakdownModel['id'];
  idAttr: string;
  modelConfig: AdBreakdownSpecs['config'];
  disabled: boolean;
  expanded?: string;
  exclude: string[];
  getSort?;
  setExpanded?;
}> = memo((props) => {
  const {
    id,
    idAttr,
    modelConfig,
    ad,
    adsAccount,
    asset,
    disabled,
    expanded,
    setExpanded,
    exclude,
    getSort = getSortByGroupName
  } = props;

  const { modelFieldsMap } = useModelFieldsByAdsAccounts([adsAccount].filter(Boolean));
  const isLoading = !(modelFieldsMap && ad);

  const finalGroups = useDimensionsSections({
    ad,
    idAttr,
    adsAccount,
    exclude,
    getSort
  });

  const selectedIndex = finalGroups.findIndex((item) => item.id === expanded);

  if (isLoading) {
    return (
      <DimensionsSection
        adsAccount={adsAccount}
        asset={asset}
        id={id}
        idAttr={idAttr}
        modelConfig={modelConfig}
        disabled={disabled}
        isLoading={isLoading}
        enabled={false}
        config={{ id: ModelFieldGroupName.CHANNEL_DIMENSION, title: 'PLACEHOLDER' }}
        expanded
        setExpanded
      />
    );
  }

  return finalGroups.map((config, index) => {
    return config.items?.length || isLoading ? (
      <DimensionsSection
        key={config.id}
        adId={ad?.[idAttr] || ad?.[Breakdown.AD_ID]}
        adsAccount={adsAccount}
        asset={asset}
        id={id}
        idAttr={idAttr}
        modelConfig={modelConfig}
        disabled={disabled}
        isLoading={isLoading}
        config={config}
        expanded={expanded === config.id}
        enabled={expanded === config.id || Math.abs(selectedIndex - index) < 2}
        setExpanded={setExpanded}
      />
    ) : null;
  });
});

export const DimensionsSection = memo((props) => {
  const {
    initialAd,
    id,
    modelConfig,
    adId,
    adsAccount,
    disabled,
    config = {},
    enabled = !initialAd,
    expanded,
    idAttr,
    setExpanded
  } = props;

  const { modelFieldsMap } = useModelFieldsByAdsAccounts([adsAccount].filter(Boolean));
  const { data, isLoading, isError } = useDimensionsSectionData({
    id,
    modelConfig,
    adId,
    idAttr,
    adsAccount,
    disabled,
    config,
    enabled
  });

  const ad = data?.result[0] || initialAd;
  const loading = isLoading || !adId;
  const placehodlers = config.id === ModelFieldGroupName.CHANNEL_DIMENSION ? 8 : 5;

  const items = useMemo(
    () =>
      loading || isLoading
        ? generatePlaceholderItemsGroup(
            Math.min(placehodlers, config.items?.length || placehodlers)
          )
        : (config.items || [])
            .map(
              (key) =>
                modelFieldsMap?.has(key) &&
                buildInsightItem(
                  modelFieldsMap?.get(key),
                  ad,
                  adsAccount,
                  modelFieldsMap?.has(key) && !isChannelDimension(modelFieldsMap?.get(key))
                )
            )
            .filter(Boolean),
    [loading, isLoading, config.items, ad, modelFieldsMap]
  );

  if (items.length === 0) {
    return null;
  }

  return (
    <InsightsSection
      id={config.id}
      title={setExpanded ? config.title : null}
      icon={setExpanded ? config.icon : null}
      expanded={expanded}
      setExpanded={setExpanded}
    >
      {isError ? (
        <ErrorMessage className={'m-4'} />
      ) : (
        <InsightsMetricsList
          items={items}
          adsAccounts={[adsAccount].filter(Boolean)}
          loading={loading}
          layout={config.id === ModelFieldGroupName.CHANNEL_DIMENSION ? '' : 'equal'}
        />
      )}
    </InsightsSection>
  );
});
