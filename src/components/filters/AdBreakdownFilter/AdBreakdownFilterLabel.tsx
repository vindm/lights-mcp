import { scaleOrdinal } from '@visx/scale';
import React, { useMemo } from 'react';
import { PLATFORM_DECL } from '#/packages/ads-account/constants/Platform';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { FieldRenderFormat } from '#/packages/model-field/types/ModelField';
import { getDimensionFields } from '#/packages/model-field/utils';
import { formatValueFull } from '#/packages/model-field/utils/format/formatValueFull';
import { NUMERIC_FORMATS } from '#/packages/model-field/utils/format/types';
import type { AdBreakdownSpecsFilter } from '#/src/types/AdBreakdownModel';
import { NUMERIC_OPERATOR_MATH_LABELS, STRING_OPERATOR_LABELS } from './constants';
import { NUMERIC_COMPARISON, STRING_COMPARISON } from './enums';
import { accentColorsRange } from '../../visualizations/utils';

export const useFilterConditionsLabels = (props: {
  value?: AdBreakdownSpecsFilter;
  adsAccounts?: AdsAccount[];
  currency?: string;
}) => {
  const { value, adsAccounts, currency: convertToCurrency } = props;

  const adsAccountIds = useMemo(() => adsAccounts?.map((acc) => acc.id), [adsAccounts]);
  const { modelFields } = useModelFieldsByAdsAccountIds(adsAccountIds);

  const currency = convertToCurrency || adsAccounts?.[0]?.currency;

  const data = value?.conditions?.reduce(
    (acc, condition) => ({
      ...acc,
      [`${condition.propertyName}:${condition.operator}`]: [
        ...(acc[`${condition.propertyName}:${condition.operator}`] || []),
        condition.value
      ].flat()
    }),
    {} as Record<string, string[]>
  );

  const colorScale = scaleOrdinal<string, string>({
    domain: getDimensionFields(modelFields).map((f) => f.name),
    range: accentColorsRange.slice(1).map((c) => `${c}/20`)
  });

  const rules = Object.keys(data || {})
    .sort()
    .map((fieldOperator) => {
      const values = data?.[fieldOperator];
      const [propertyName, operator] = fieldOperator.split(':');

      const modelField = modelFields?.find((field) => field.propertyName === propertyName);

      const fieldLabel = [Breakdown.AD_ACCOUNT_ID, Breakdown.AD_ACCOUNT_NAME].includes(
        (modelField?.propertyName || propertyName) as Breakdown
      )
        ? 'Account name'
        : modelField?.name || propertyName;

      const format = modelField?.renderFormat || FieldRenderFormat.STRING;

      const operatorLabel =
        (NUMERIC_FORMATS.includes(format)
          ? NUMERIC_OPERATOR_MATH_LABELS[operator as NUMERIC_COMPARISON]
          : STRING_OPERATOR_LABELS[operator as STRING_COMPARISON]) || operator;

      const valuesLabel = values
        ?.map((value: string) => {
          return modelField
            ? (modelField.propertyName === Breakdown.PLATFORM && PLATFORM_DECL[value]?.name) ||
                ([Breakdown.AD_ACCOUNT_ID, Breakdown.AD_ACCOUNT_NAME].includes(
                  (modelField?.propertyName || propertyName) as Breakdown
                ) &&
                  adsAccounts?.find((acc) => String(acc.adsAccountId) === String(value))
                    ?.adsAccountName) ||
                formatValueFull(value, modelField.renderFormat as FieldRenderFormat, currency)
            : value;
        })
        .join(` ${value?.operator?.toLowerCase()} `);

      return { fieldLabel, operatorLabel, valuesLabel };
    });

  return {
    operator: value?.operator?.toLowerCase(),
    rules,
    colorScale
  };
};

export const AdBreakdownFilterLabel: React.FC<{
  value?: AdBreakdownSpecsFilter;
  adsAccounts?: AdsAccount[];
  currency?: string;
}> = (props) => {
  const { value, adsAccounts, currency } = props;

  const { operator, rules } = useFilterConditionsLabels({ value, adsAccounts, currency });

  const label = (
    <span>
      {rules.map((rule, i) => {
        const { fieldLabel, operatorLabel, valuesLabel } = rule;

        return (
          <React.Fragment key={i}>
            <span>
              {fieldLabel} <span className={'text-gray-500'}>{operatorLabel}</span> {valuesLabel}
            </span>
            {i !== rules.length - 1 ? <span className={'text-gray-500'}>, {operator} </span> : ''}
          </React.Fragment>
        );
      })}
    </span>
  );

  return label;
};
