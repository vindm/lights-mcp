import React from 'react';
import { useWorkspaceAdsAccount } from '#/src/hooks/useWorkspaceAdsAccount';
import { useModelFieldsQuery } from '#/src/queries/useModelFieldsQuery';
import type { AdBreakdownSpecsFilter } from '#/src/types/AdBreakdownModel';
import { FieldRenderFormat } from '#/src/types/ModelField';
import type { AdsAccount } from '#/src/types/Workspace';
import { formatValueFull } from '#/src/utils/format/formatValueFull';
import { NUMERIC_FORMATS } from '#/src/utils/format/types';
import { NUMERIC_OPERATOR_MATH_LABELS, STRING_OPERATOR_LABELS } from './constants';
import { NUMERIC_COMPARISON, STRING_COMPARISON } from './enums';

export const useFilterConditionsLabels = (props: {
  value?: AdBreakdownSpecsFilter;
  adsAccountId?: AdsAccount['id'];
}) => {
  const { value, adsAccountId } = props;

  const { data: modelFields } = useModelFieldsQuery(adsAccountId);
  const currency = useWorkspaceAdsAccount(adsAccountId)?.currency;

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

      const fieldLabel = modelField?.name || propertyName;

      const format = modelField?.renderFormat || FieldRenderFormat.STRING;

      const operatorLabel =
        (NUMERIC_FORMATS.includes(format)
          ? NUMERIC_OPERATOR_MATH_LABELS[operator as NUMERIC_COMPARISON]
          : STRING_OPERATOR_LABELS[operator as STRING_COMPARISON]) || operator;

      const valuesLabel = values
        ?.map((value: string) =>
          modelField
            ? formatValueFull(value, modelField.renderFormat as FieldRenderFormat, currency)
            : value
        )
        .join(' or ');

      return { fieldLabel, operatorLabel, valuesLabel };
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

  const label = (
    <span>
      {rules.map((rule, i) => {
        const { fieldLabel, operatorLabel, valuesLabel } = rule;

        return (
          <React.Fragment key={i}>
            <span>
              {fieldLabel} <span className={'text-gray-500'}>{operatorLabel}</span> {valuesLabel}
            </span>
            {i !== rules.length - 1 ? `, ${operator} ` : ''}
          </React.Fragment>
        );
      })}
    </span>
  );

  return label;
};
