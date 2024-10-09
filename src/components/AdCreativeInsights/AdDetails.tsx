import React, { useMemo } from 'react';
import { PLATFORM_DECL, Platform } from '#/packages/ads-account/constants/Platform';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { CREATIVE_MODEL_FIELDS } from '#/packages/model-field/constants/modelFields';
import { getDimensionGroupName } from '#/packages/model-field/hooks/useDimensionsOptions';
import { useGroupedDimensionModelFields } from '#/packages/model-field/hooks/useGroupedDimensionModelFields';
import { useModelFields } from '#/packages/model-field/hooks/useModelFields';
import {
  FieldRenderFormat,
  ModelField,
  ModelFieldGroupName
} from '#/packages/model-field/types/ModelField';
import { isAIDimension, isChannelDimension } from '#/packages/model-field/utils';
import { classNames } from '#/packages/ui';
import { AssetTypeBadge } from '#/src/components/AdBreakdown/AssetTypeBadge';
import { generatePlaceholderItemsGroup } from '#/src/components/AdCreativeInsights/generatePlaceholderItemsGroup';
import { ErrorMessage } from '#/src/components/ErrorMessage';
import {
  LOGICAL_OPERATOR,
  STRING_COMPARISON
} from '#/src/components/filters/AdBreakdownFilter/enums';
import { createBaseColumn } from '#/src/hooks/AdBreakdownModel/utils/columns';
import { useSimpleAdBreakdownResultQuery } from '#/src/queries/useAdBreakdownResultQuery';
import type { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import type { AdCreative, AdCreativeAsset } from '#/src/types/AdCreative';
import { AdCreativeAssetType } from '#/src/types/AdCreative';
import { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';
import { customSort } from '#/src/utils/custom-sort';
import { InsightsMetricsList } from './InsightsMetricsList';
import { InsightsSection } from './InsightsSection';

export const AdDetails: React.FC<{
  ad?: AdCreative;
  asset?: AdCreativeAsset;
  model: AdBreakdownModel;
  disabled: boolean;
  expanded: string;
  setExpanded;
}> = (props) => {
  const { ad, asset, model, disabled, expanded, setExpanded } = props;
  const { modelFields, modelFieldsMap } = useModelFields(model.modelData.config.adsAccountId);
  const dimensionsByGroups = useGroupedDimensionModelFields(model.modelData.config.adsAccountId, {
    include: [
      Breakdown.CAMPAIGN_ID,
      Breakdown.ADSET_ID,
      model.modelData.config.breakdown || Breakdown.AD_ID,
      Breakdown.FACEBOOK_PAGE_ID
    ],
    includeDynamic: ad?.assetType === AdCreativeAssetType.DYNAMIC_CREATIVE,
    exclude: [Breakdown.VIDEO_ASSET, Breakdown.IMAGE_ASSET]
  });

  const sortMap = useMemo(
    () => new Map(modelFields?.map((field, i) => [field.propertyName, i])),
    [modelFields]
  );

  const isLoading = !(modelFieldsMap && ad);

  const finalGroups = useMemo(
    () =>
      (Object.keys(dimensionsByGroups) as ModelFieldGroupName[]).map((groupName) => ({
        id: groupName,
        title:
          groupName === ModelFieldGroupName.CUSTOM_DIMENSION
            ? `${ModelFieldGroupName.CUSTOM_DIMENSION} Dimensions`
            : getDimensionGroupName(groupName, model.adsAccount?.type),
        icon: getIconByGroupName(groupName, model.adsAccount?.type),
        items: customSort(
          dimensionsByGroups[groupName] as ModelField['groupName'][],
          getSortByGroupName(groupName),
          (a, b) => (sortMap.get(a) - sortMap.get(b) > 0 ? 1 : -1)
        )
      })),
    [model.adsAccount?.type, dimensionsByGroups, modelFields, sortMap]
  );

  const selctedIndex = finalGroups.findIndex((item) => item.id === expanded);

  return finalGroups.map((config, index) => {
    return config.items?.length ? (
      <DimensionsSection
        key={config.id}
        adId={ad?.[model.modelData.config.breakdown || Breakdown.AD_ID]}
        asset={asset}
        model={model}
        disabled={disabled}
        isLoading={isLoading}
        config={config}
        expanded={expanded}
        setExpanded={setExpanded}
        enabled={config.id === expanded || Math.abs(selctedIndex - index) < 2}
      />
    ) : null;
  });
};

const DimensionsSection = (props) => {
  const { adId, model, disabled, config, enabled, expanded, setExpanded } = props;
  const { modelFieldsMap } = useModelFields(model.adsAccount.id);

  const requestSpecs = useMemo<AdBreakdownSpecs>(
    () => ({
      ...model.modelData,
      columns: [
        createBaseColumn(model.modelData.config.breakdown),
        ...config.items.map((key) =>
          key === model.modelData.config.breakdown ? null : createBaseColumn(key)
        )
      ].filter(Boolean),
      config: {
        ...model.modelData.config,
        sort: [{ propertyName: config.items[0], direction: 'ASC' }],
        dynamicFilters: [
          {
            operator: LOGICAL_OPERATOR.AND,
            conditions: [
              {
                propertyName: model.modelData.config.breakdown,
                operator: STRING_COMPARISON.EQUALS,
                value: adId
              }
            ]
          }
        ]
      },
      pagination: { pageNumber: 0, pageSize: 1 }
    }),
    [model.modelData, adId, config.items]
  );

  const { data, isLoading, isError } = useSimpleAdBreakdownResultQuery(
    model.id,
    requestSpecs,
    ChartType.PREVIEW,
    {
      enabled: Boolean(adId && enabled),
      public: disabled,
      keepPreviousData: true,
      refetchOnWindowFocus: false
    }
  );

  const ad = data?.result[0] || {};
  const loading = isLoading || !adId;
  const placehodlers = config.id === ModelFieldGroupName.CHANNEL_DIMENSION ? 8 : 5;

  const items = useMemo(
    () =>
      loading
        ? generatePlaceholderItemsGroup(Math.min(placehodlers, config.items.length || placehodlers))
        : (config.items || [])
            .map((key) =>
              buildItem(modelFieldsMap?.get(key), ad, !isChannelDimension(modelFieldsMap?.get(key)))
            )
            .filter(Boolean)
            .map((it) => {
              if (isAIDimension(modelFieldsMap?.get(it.key))) {
                return {
                  ...it,
                  name: modelFieldsMap?.get(it.key).name.replace('[AI] ', '')
                };
              }

              if (model.adsAccount.type === Platform.META) {
                if (it.key === Breakdown.CAMPAIGN_NAME) {
                  return ad?.[Breakdown.CAMPAIGN_ID]
                    ? {
                        ...it,
                        name: 'Campaign',
                        label: ad[Breakdown.CAMPAIGN_NAME],
                        value: `https://adsmanager.facebook.com/adsmanager/manage/campaigns/edit?act=${model.adsAccount.adsAccountId}&selected_campaign_ids=${ad[Breakdown.CAMPAIGN_ID]}`,
                        renderFormat: FieldRenderFormat.URL
                        // sublabel: `ID ${ad?.[Breakdown.CAMPAIGN_ID]}`
                      }
                    : it;
                }
                if (it.key === Breakdown.CAMPAIGN_ID) {
                  return null;
                }

                if (it.key === Breakdown.ADSET_NAME) {
                  return ad?.[Breakdown.ADSET_ID]
                    ? {
                        ...it,
                        name: 'Adset',
                        label: ad[Breakdown.ADSET_NAME],
                        value: `https://adsmanager.facebook.com/adsmanager/manage/adsets/edit?act=${model.adsAccount.adsAccountId}&selected_campaign_ids=${ad[Breakdown.CAMPAIGN_ID]}&selected_adset_ids=${ad[Breakdown.ADSET_ID]}`,
                        renderFormat: FieldRenderFormat.URL
                        // sublabel: `ID ${ad?.[Breakdown.ADSET_ID]}`
                      }
                    : it;
                }
                if (it.key === Breakdown.ADSET_ID) {
                  return null;
                }

                if (it.key === Breakdown.AD_ID) {
                  return {
                    ...it,
                    name: 'Ad',
                    label: ad[Breakdown.AD_NAME],
                    value: `https://adsmanager.facebook.com/adsmanager/manage/ads/edit?act=${model.adsAccount.adsAccountId}&selected_campaign_ids=${ad[Breakdown.CAMPAIGN_ID]}&selected_adset_ids=${ad[Breakdown.ADSET_ID]}&selected_ad_ids=${ad[Breakdown.AD_ID]}`,
                    renderFormat: FieldRenderFormat.URL,
                    sublabel: `ID ${ad?.[Breakdown.AD_ID]}`
                  };
                }
                if (it.key === Breakdown.AD_NAME) {
                  return null;
                }

                if (it.key === Breakdown.FACEBOOK_PAGE_NAME) {
                  return ad?.[Breakdown.FACEBOOK_PAGE_ID]
                    ? {
                        ...it,
                        label: ad[Breakdown.FACEBOOK_PAGE_NAME],
                        value: `https://facebook.com/${ad[Breakdown.FACEBOOK_PAGE_ID]}`,
                        renderFormat: FieldRenderFormat.URL
                      }
                    : it;
                }
                if (it.key === Breakdown.FACEBOOK_PAGE_ID) {
                  return null;
                }
              }

              if (it.key === Breakdown.ASSET_TYPE) {
                return ad[Breakdown.ASSET_TYPE]
                  ? {
                      ...it,
                      render: (value) => (
                        <AssetTypeBadge assetType={value} size={'md'} color={'neutral'} />
                      )
                    }
                  : null;
              }

              if (it.key === Breakdown.CALL_TO_ACTION_TYPE) {
                return ad[Breakdown.CALL_TO_ACTION_TYPE]
                  ? {
                      ...it,
                      // todo support more labels!
                      value: { LEARN_MORE: 'Learn more' }[it.value]
                    }
                  : null;
              }

              return it;
            })
            .filter(Boolean),
    [loading, config, ad, modelFieldsMap, model.adsAccount]
  );

  return (
    <InsightsSection
      id={config.id}
      title={config.title}
      icon={config.icon}
      expanded={expanded === config.id}
      setExpanded={setExpanded}
    >
      {isError ? (
        <ErrorMessage className={'m-4'} />
      ) : (
        <InsightsMetricsList
          items={items}
          modelFieldsMap={modelFieldsMap}
          currency={model.adsAccount.currency}
          loading={loading}
          layout={config.id === ModelFieldGroupName.CHANNEL_DIMENSION ? '' : 'equal'}
        />
      )}
    </InsightsSection>
  );
};

export const buildItem = (
  field: ModelField | null | undefined,
  ad?: AdCreative,
  allowEmpty = false
) =>
  allowEmpty ||
  (field && typeof ad?.[field.propertyName] !== 'undefined' && ad?.[field.propertyName] !== null)
    ? {
        key: field.propertyName,
        value: ad?.[field.propertyName]
      }
    : null;

const getIconByGroupName = (groupName: ModelFieldGroupName, accountType?: AdsAccount['type']) => {
  if (groupName === ModelFieldGroupName.CHANNEL_DIMENSION && accountType) {
    return (props) => {
      const Icon = PLATFORM_DECL[accountType]?.element;
      return <Icon {...props} className={classNames(props.className, '')} />;
    };
  } else {
    return null;
  }
};

const getSortByGroupName = (groupName: ModelFieldGroupName) => {
  if (groupName === ModelFieldGroupName.CHANNEL_DIMENSION) {
    return CREATIVE_MODEL_FIELDS;
  }
};
