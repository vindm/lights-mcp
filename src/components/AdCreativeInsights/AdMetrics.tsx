import React, { useMemo } from 'react';
import { useGroupedMeasurementModelFields } from '#/packages/model-field/hooks/useGroupedMeasurementModelFields';
import {
  useModelFieldsByAdsAccountIds,
  useModelFieldsByAdsAccounts
} from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ModelField, ModelFieldGroupName } from '#/packages/model-field/types/ModelField';
import { buildInsightItem } from '#/src/components/AdCreativeInsights/buildInsightItem';
import { generatePlaceholderItemsGroup } from '#/src/components/AdCreativeInsights/generatePlaceholderItemsGroup';
import { InsightsMetricsList } from '#/src/components/AdCreativeInsights/InsightsMetricsList';
import { InsightsSection } from '#/src/components/AdCreativeInsights/InsightsSection';
import { ErrorMessage } from '#/src/components/ErrorMessage';
import {
  LOGICAL_OPERATOR,
  STRING_COMPARISON
} from '#/src/components/filters/AdBreakdownFilter/enums';
import { createBaseColumn } from '#/src/hooks/AdBreakdownModel/utils/columns';
import { useSimpleAdBreakdownResultQuery } from '#/src/queries/useAdBreakdownResultQuery/useSimpleAdBreakdownResultQuery';
import { AdBreakdownModel, AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { AdCreative } from '#/src/types/AdCreative';
import { ChartType } from '#/src/types/ChartType';
import { customSort } from '#/src/utils/custom-sort';

export const AdMetrics: React.FC<{
  ad?: AdCreative;
  model: AdBreakdownModel;
  disabled?: boolean;
  expanded;
  setExpanded;
  exclude;
}> = (props) => {
  const { ad, model, disabled, expanded, setExpanded, exclude } = props;

  const { modelData } = model;
  const { modelFields, modelFieldsMap } = useModelFieldsByAdsAccountIds(
    modelData.config.adsAccountIds
  );
  const measurementsByGroups = useGroupedMeasurementModelFields(modelData.config.adsAccountIds, {
    exclude
  });

  const isLoading = !(modelFieldsMap && ad);

  const finalGroups = (Object.keys(measurementsByGroups) as ModelFieldGroupName[]).map(
    (groupName) => ({
      id: groupName,
      title: groupName?.replace(' metrics', ''),
      items: customSort(
        measurementsByGroups[groupName] as ModelField['groupName'][],
        null,
        (a, b) => (modelFieldsMap.get(a)?.index - modelFieldsMap.get(b)?.index > 0 ? 1 : -1)
      )
    })
  );

  const selctedIndex = finalGroups.findIndex((item) => item.id === expanded);

  return finalGroups.map((config, index) =>
    config.items?.length ? (
      <MetricsSection
        key={config.id}
        ad={ad}
        breakdowns={model.modelData.config.breakdowns || [Breakdown.AD_ID]}
        model={model}
        disabled={disabled}
        isLoading={isLoading}
        config={config}
        expanded={expanded}
        setExpanded={setExpanded}
        enabled={config.id === expanded || Math.abs(selctedIndex - index) < 2}
      />
    ) : null
  );
};

const MetricsSection = (props) => {
  const { ad, breakdowns, model, disabled, config, expanded, setExpanded, enabled } = props;
  const { modelFieldsMap } = useModelFieldsByAdsAccounts(model.adsAccounts);

  const requestSpecs = useMemo<AdBreakdownSpecs>(
    () => ({
      ...model.modelData,
      columns: config.items.map((key) => createBaseColumn(key)),
      config: {
        ...model.modelData.config,
        compareTimeRangeType: null,
        comparePeriod: null,
        sort: [{ propertyName: config.items[0], direction: 'ASC' }],
        dynamicFilters: [
          {
            operator: LOGICAL_OPERATOR.AND,
            conditions: breakdowns.map((breakdown) => ({
              propertyName: breakdown,
              operator: STRING_COMPARISON.EQUALS,
              value: ad?.[breakdown]
            }))
          }
        ]
      },
      pagination: { pageNumber: 0, pageSize: 1 }
    }),
    [model.modelData, ad, breakdowns, config.items]
  );

  const { data, isLoading, isError } = useSimpleAdBreakdownResultQuery(
    model.id,
    requestSpecs,
    ChartType.PREVIEW,
    {
      enabled: Boolean(ad && enabled),
      public: disabled,
      keepPreviousData: true,
      refetchOnWindowFocus: false
    }
  );

  const loadedAd = data?.result[0] || {};

  const items = useMemo(
    () =>
      isLoading
        ? generatePlaceholderItemsGroup(Math.min(5, config.items.length))
        : (config.items || [])
            .map((key) => buildInsightItem(modelFieldsMap?.get(key), loadedAd))
            .filter(Boolean),
    [isLoading, config, loadedAd, modelFieldsMap]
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
          adsAccounts={model.adsAccounts}
          loading={isLoading}
          layout={'equal'}
        />
      )}
    </InsightsSection>
  );
};
