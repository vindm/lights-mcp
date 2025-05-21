import React, { useMemo } from 'react';
import { buildInsightItem } from '#/packages/ad-creative/components/AdCreativeInsights/buildInsightItem';
import { generatePlaceholderItemsGroup } from '#/packages/ad-creative/components/AdCreativeInsights/generatePlaceholderItemsGroup';
import { InsightsMetricsList } from '#/packages/ad-creative/components/AdCreativeInsights/InsightsMetricsList';
import { InsightsSection } from '#/packages/ad-creative/components/AdCreativeInsights/InsightsSection';
import { AdCreative } from '#/packages/ad-creative/types/AdCreative';
import { useSimpleAdBreakdownResultQuery } from '#/packages/answer/queries/useAdBreakdownResultQuery/useSimpleAdBreakdownResultQuery';
import { CustomDimension } from '#/packages/custom-dimension/types/CustomDimension';
import { createBaseColumn } from '#/packages/model/hooks/AdBreakdownModel/utils/columns';
import { AdBreakdownModel, AdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { useGroupedMeasurementModelFields } from '#/packages/model-field/hooks/useGroupedMeasurementModelFields';
import {
  useModelFieldsByAdsAccountIds,
  useModelFieldsByAdsAccounts
} from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ModelField, ModelFieldGroupName } from '#/packages/model-field/types/ModelField';
import { ErrorMessage } from '#/src/components/ErrorMessage';
import { LOGICAL_OPERATOR, STRING_COMPARISON } from '#/src/components/filters/filter/enums';
import { customSort } from '#/src/utils/custom-sort';

export const AdMetrics: React.FC<{
  ad?: AdCreative;
  model: AdBreakdownModel;
  disabled?: boolean;
  expanded: boolean;
  setExpanded: (expanded: boolean) => void;
  exclude: string[];
}> = (props) => {
  const { ad, model, disabled, expanded, setExpanded, exclude } = props;

  const { modelData } = model;
  const { modelFieldsMap, modelFields } = useModelFieldsByAdsAccountIds(
    modelData.config.adsAccountIds
  );
  const excludedFieldsForPublic = useMemo(() => {
    return disabled
      ? modelFields
          ?.map((it) => it.propertyName)
          .filter(
            (it) =>
              !model.modelData.visualization?.columns.map((col) => col.propertyName).includes(it)
          )
      : [];
  }, [disabled, model.modelData.visualization?.columns, modelFields]);

  const measurementsByGroups = useGroupedMeasurementModelFields(modelData.config.adsAccountIds, {
    exclude: [...exclude, ...(excludedFieldsForPublic || [])]
  });

  const isLoading = !(modelFieldsMap && ad);

  const finalGroups = (Object.keys(measurementsByGroups) as ModelFieldGroupName[]).map(
    (groupName) => ({
      id: groupName,
      title: groupName?.replace(' metrics', ''),
      items: customSort(
        measurementsByGroups[groupName] as ModelField['groupName'][],
        null,
        (a, b) =>
          modelFieldsMap?.get(a as ModelFieldGroupName)?.index -
            modelFieldsMap?.get(b as ModelFieldGroupName)?.index >
          0
            ? 1
            : -1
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

const MetricsSection = (props: {
  ad: AdCreative;
  breakdowns: (Breakdown | CustomDimension)[];
  model: AdBreakdownModel;
  disabled: boolean;
  enabled: boolean;
  expanded: boolean;
  config: any;
  setExpanded: (expanded: boolean) => void;
}) => {
  const { ad, breakdowns, model, disabled, config, expanded, setExpanded, enabled } = props;
  const { modelFieldsMap } = useModelFieldsByAdsAccounts(model.adsAccounts);

  const requestSpecs = useMemo<AdBreakdownSpecs>(
    () => ({
      ...model.modelData,
      columns: config.items.map((key) => createBaseColumn(key)),
      config: {
        ...model.modelData.config,
        compareTo: null,
        comparePeriod: null,
        sort: [{ propertyName: config.items[0], direction: 'ASC' }],
        dynamicFilters: breakdowns?.map((breakdown) => ({
          operator: LOGICAL_OPERATOR.AND,
          conditions:
            typeof breakdown === 'string'
              ? [
                  {
                    propertyName: breakdown as string,
                    operator: STRING_COMPARISON.IN,
                    value: [ad?.[breakdown]]
                  }
                ]
              : breakdown.expressions.find((exp) => exp.groupName === ad?.[breakdown.propertyName])
                  ?.rules[0].conditions || []
        }))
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
      refetchOnWindowFocus: false,
      keepEmpty: true
    }
  );

  const loadedAd = data?.result[0];

  const items = useMemo(
    () =>
      isLoading
        ? generatePlaceholderItemsGroup(Math.min(5, config.items.length))
        : (config.items || [])
            .map((key) =>
              buildInsightItem(modelFieldsMap?.get(key), (loadedAd || {}) as AdCreative)
            )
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
