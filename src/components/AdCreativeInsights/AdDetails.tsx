import { CubeIcon, SparklesIcon } from '@heroicons/react/24/outline';
import React, { useMemo } from 'react';
import { classNames } from '#/packages/ui';
import { AssetTypeBadge } from '#/src/components/AdBreakdown/AssetTypeBadge';
import { generatePlaceholderItemsGroup } from '#/src/components/AdCreativeInsights/generatePlaceholderItemsGroup';
import { ErrorMessage } from '#/src/components/ErrorMessage';
import {
  LOGICAL_OPERATOR,
  STRING_COMPARISON
} from '#/src/components/filters/AdBreakdownFilter/enums';
import { CREATIVE_MODEL_FIELDS } from '#/src/constants/modelFields';
import { PLATFORM_DECL } from '#/src/constants/Platform';
import { createBaseColumn } from '#/src/hooks/AdBreakdownModel/utils/columns';
import { useGroupedDimensionModelFields } from '#/src/hooks/ModelField/useGroupedDimensionModelFields';
import { useModelFields } from '#/src/hooks/useModelFields';
import { useSimpleAdBreakdownResultQuery } from '#/src/queries/useAdBreakdownResultQuery';
import type { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import type { AdCreative } from '#/src/types/AdCreative';
import { AdCreativeAssetType } from '#/src/types/AdCreative';
import { AdsAccount } from '#/src/types/AdsAccount';
import { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';
import { FieldRenderFormat, ModelField, ModelFieldGroupName } from '#/src/types/ModelField';
import { customSort } from '#/src/utils/custom-sort';
import { isAIDimension, isChannelDimension } from '#/src/utils/model-fields';
import { InsightsMetricsList } from './InsightsMetricsList';
import { InsightsSection } from './InsightsSection';

export const AdDetails: React.FC<{
  ad?: AdCreative;
  model: AdBreakdownModel;
  disabled: boolean;
  expanded: string;
  setExpanded;
}> = (props) => {
  const { ad, model, disabled, expanded, setExpanded } = props;
  const { modelFields, modelFieldsMap } = useModelFields(model.modelData.config.adsAccountId);
  const dimensionsByGroups = useGroupedDimensionModelFields(model.modelData.config.adsAccountId, {
    include: [model.modelData.config.breakdown || Breakdown.AD_ID, Breakdown.FACEBOOK_PAGE_ID],
    includeDynamic: ad?.assetType === AdCreativeAssetType.DYNAMIC_CREATIVE
  });

  const isLoading = !(modelFieldsMap && ad);

  const finalGroups = (Object.keys(dimensionsByGroups) as ModelFieldGroupName[]).map(
    (groupName) => ({
      id: groupName,
      title:
        {
          [ModelFieldGroupName.CHANNEL_DIMENSION]: PLATFORM_DECL[model.adsAccount?.type].name,
          [ModelFieldGroupName.AI_DIMENSION]: 'AI-generated',
          [ModelFieldGroupName.CUSTOM_DIMENSION]: 'Custom dimensions'
        }[groupName] || groupName,
      icon: getIconByGroupName(groupName, model.adsAccount?.type),
      items: customSort(
        dimensionsByGroups[groupName] as ModelField['groupName'][],
        getSortByGroupName(groupName),
        (a, b) =>
          modelFields?.indexOf(modelFieldsMap?.get(a)) -
            modelFields?.indexOf(modelFieldsMap?.get(b)) >
          0
            ? 1
            : -1
      )
    })
  );

  return finalGroups.map((config) =>
    config.items?.length ? (
      <DimensionsSection
        key={config.id}
        adId={ad?.[model.modelData.config.breakdown || Breakdown.AD_ID]}
        model={model}
        disabled={disabled}
        isLoading={isLoading}
        config={config}
        expanded={expanded}
        setExpanded={setExpanded}
      />
    ) : null
  );
};

const DimensionsSection = (props) => {
  const { adId, model, disabled, config, expanded, setExpanded } = props;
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
      enabled: Boolean(adId && expanded === config.id),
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
              if (it.key === Breakdown.FACEBOOK_PAGE_NAME) {
                return ad?.[Breakdown.FACEBOOK_PAGE_ID]
                  ? {
                      ...it,
                      label: ad[Breakdown.FACEBOOK_PAGE_NAME],
                      value: `https://facebook.com/${ad[Breakdown.FACEBOOK_PAGE_ID]}`,
                      renderFormat: FieldRenderFormat.URL
                    }
                  : it;
              } else if (it.key === Breakdown.FACEBOOK_PAGE_ID) {
                return null;
              } else if (it.key === Breakdown.ASSET_TYPE) {
                return ad[Breakdown.ASSET_TYPE]
                  ? {
                      ...it,
                      render: (value) => (
                        <AssetTypeBadge assetType={value} size={'md'} color={'neutral'} />
                      )
                    }
                  : null;
              } else if (it.key === Breakdown.CALL_TO_ACTION_TYPE) {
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
    [loading, config, ad, modelFieldsMap]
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
        <ErrorMessage />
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
