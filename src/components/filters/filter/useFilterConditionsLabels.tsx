import { scaleOrdinal } from '@visx/scale';
import { useMemo } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useCustomBreakdownQuery } from '#/packages/custom-dimension/queries/useCustomDimensionsQuery';
import type { AdBreakdownSpecsFilter } from '#/packages/model/types/AdBreakdownModel';
import { FieldRenderFormat, getDimensionFields, isDimension } from '#/packages/model-field';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { formatValueFull } from '#/packages/model-field/utils/format/formatValueFull';
import { NUMERIC_FORMATS } from '#/packages/model-field/utils/format/types';
import { getGroupingLabel } from '#/packages/model-field/utils/getGroupingLabel';
import { normalizeBreakdownTitle } from '#/packages/model-field/utils/normalizeBreakdownTitle';
import {
  NUMERIC_OPERATOR_MATH_LABELS,
  STRING_OPERATOR_LABELS,
  getStringComparisonOperator
} from '#/src/components/filters/filter/constants';
import { NUMERIC_COMPARISON } from '#/src/components/filters/filter/enums';
import { accentColorsRange } from '#/src/components/visualizations/utils';

export const useFilterConditionsLabels = (props: {
  value?: AdBreakdownSpecsFilter;
  adsAccounts?: AdsAccount[];
  currency?: string;
}) => {
  const { value, adsAccounts, currency: convertToCurrency } = props;
  const { data: customBreakdowns } = useCustomBreakdownQuery();

  const adsAccountIds = useMemo(() => adsAccounts?.map((acc) => acc.id), [adsAccounts]);
  const { modelFields, modelFieldsMap } = useModelFieldsByAdsAccountIds(adsAccountIds);

  const currency = convertToCurrency || adsAccounts?.[0]?.currency;

  const data = value?.conditions?.reduce(
    (acc, condition) => ({
      ...acc,
      [`${condition.propertyName}:${condition.operator}`]: [
        ...(acc[`${condition.propertyName}:${condition.operator}`] || []),
        condition.value
      ]
    }),
    {} as Record<string, string[]>
  );

  const colorScale = scaleOrdinal<string, string>({
    domain: getDimensionFields(modelFields).map((f) => f.name),
    range: accentColorsRange.slice(1).map((c) => `${c}/20`)
  });

  const rules = useMemo(
    () =>
      Object.keys(data || {})
        .sort()
        .map((fieldOperator) => {
          const values = data?.[fieldOperator];
          const [propertyName, operator] = fieldOperator.split(':');
          const hasValues = values?.filter(Boolean).length > 0;

          const modelField = modelFieldsMap?.get(propertyName);
          const fieldLabel = getGroupingLabel(modelField, { customBreakdowns });

          const format = modelField?.renderFormat || FieldRenderFormat.STRING;

          const operatorLabel =
            (NUMERIC_FORMATS.includes(format)
              ? NUMERIC_OPERATOR_MATH_LABELS[operator as NUMERIC_COMPARISON]
              : STRING_OPERATOR_LABELS[getStringComparisonOperator(operator, values)]) || operator;

          const valuesLabel = !hasValues
            ? null
            : values
                ?.map((value: string | string[]) => {
                  Array.isArray(value) || (value = [value].filter(Boolean));

                  if (!modelField) {
                    return value.join(', ');
                  }

                  if (isDimension(modelField)) {
                    return value
                      .map((value: string) =>
                        normalizeBreakdownTitle({
                          keys: [propertyName],
                          data: { [propertyName]: value },
                          adsAccounts
                        })
                      )
                      .join(', ');
                  }

                  return value
                    .map((value) =>
                      formatValueFull(
                        value,
                        modelField.renderFormat as FieldRenderFormat,
                        currency,
                        undefined,
                        true
                      )
                    )
                    .join(', ');
                })
                .join(` ${value?.operator?.toLowerCase()} `);

          return { fieldLabel, operatorLabel, valuesLabel };
        }),
    [data, modelFieldsMap, customBreakdowns, value?.operator, adsAccounts, currency]
  );

  return {
    operator: value?.operator?.toLowerCase(),
    rules,
    colorScale
  };
};
