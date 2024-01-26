import React from 'react';
import { breakdownLabels } from '#/src/constants/breakdown';
import { Breakdown } from '#/src/types/Breakdown';
import { getFullMetricValueLabel } from '#/src/components/metrics/utils';
import { BreakdownFilter } from '../../../types/BreakdownFilter';
import { NUMERIC_COMPARISON, STRING_COMPARISON } from './enums';
import { NUMERIC_FORMATS, NUMERIC_OPERATOR_MATH_LABELS, STRING_OPERATOR_LABELS } from './constants';
import { FieldRenderFormat } from '#/src/types/ModelField';
import { AdBreakdownModelValue } from '#/src/types/AdBreakdownModel';
import { useModelFieldsQuery } from '#/src/queries/useModelFieldsQuery';

export const AdBreakdownFilterLabel: React.FC<{
  value?: BreakdownFilter;
  modelValue: AdBreakdownModelValue;
}> = (props) => {
  const { value, modelValue } = props;

  const { data: modelFields } = useModelFieldsQuery(modelValue?.adsAccountId);

  const data = value?.conditions.reduce(
    (acc, condition) => ({
      ...acc,
      [`${condition.fieldName}:${condition.operator}`]: [
        ...(acc[`${condition.fieldName}:${condition.operator}`] || []),
        condition.value
      ]
    }),
    {} as Record<string, string[]>
  );

  const label = Object.keys(data || {})
    .sort()
    .map((fieldOperator) => {
      const values = data?.[fieldOperator];
      const [fieldName, operator] = fieldOperator.split(':');

      const modelField = modelFields?.find((field) => field.propertyName === fieldName);

      const fieldLabel = breakdownLabels[fieldName as Breakdown] || modelField?.name || fieldName;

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
    })
    .join(`, ${value?.operator.toLowerCase()} `);

  return <span className={'truncate'}>{label}</span>;
};
