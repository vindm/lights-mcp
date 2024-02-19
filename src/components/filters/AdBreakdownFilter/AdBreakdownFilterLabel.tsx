import React from 'react';
import { breakdownLabels } from '#/src/constants/breakdown';
import { Breakdown } from '#/src/types/Breakdown';
import { getFullMetricValueLabel } from '#/src/components/metrics/utils';
import { NUMERIC_COMPARISON, STRING_COMPARISON } from './enums';
import { NUMERIC_FORMATS, NUMERIC_OPERATOR_MATH_LABELS, STRING_OPERATOR_LABELS } from './constants';
import { FieldRenderFormat } from '#/src/types/ModelField';
import type { AdsAccount } from '#/src/types/Workspace';
import type { AdBreakdownSpecsFilter } from '#/src/types/AdBreakdownModel';
import { useModelFieldsQuery } from '#/src/queries/useModelFieldsQuery';

export const useFilterConditionsLabels = (props: {
  value?: AdBreakdownSpecsFilter;
  adsAccountId?: AdsAccount['id'];
}) => {
  const { value, adsAccountId } = props;

  const { data: modelFields } = useModelFieldsQuery(adsAccountId);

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

  const rules = Object.keys(data || {})
    .sort()
    .map((fieldOperator) => {
      const values = data?.[fieldOperator];
      const [propertyName, operator] = fieldOperator.split(':');

      const modelField = modelFields?.find((field) => field.propertyName === propertyName);

      const fieldLabel =
        breakdownLabels[propertyName as Breakdown] || modelField?.name || propertyName;

      const format = modelField?.renderFormat || FieldRenderFormat.STRING;

      const operatorLabel =
        (NUMERIC_FORMATS.includes(format)
          ? NUMERIC_OPERATOR_MATH_LABELS[operator as NUMERIC_COMPARISON]
          : STRING_OPERATOR_LABELS[operator as STRING_COMPARISON]) || operator;

      const valuesLabel = values
        ?.map((value: string) =>
          modelField
            ? getFullMetricValueLabel(value, modelField.renderFormat as FieldRenderFormat)
            : value
        )
        .join(' or ');

      return [fieldLabel, operatorLabel, valuesLabel].join(' ');
    });

  return {
    operator: value?.operator?.toLowerCase(),
    rules
  };
};

export const AdBreakdownFilterLabel: React.FC<{
  value?: AdBreakdownSpecsFilter;
  adsAccountId?: AdsAccount['id'];
}> = (props) => {
  const { value, adsAccountId } = props;

  const { operator, rules } = useFilterConditionsLabels({ value, adsAccountId });

  const label = rules.join(`, ${operator} `);

  return <span className={'truncate'}>{label}</span>;
};
