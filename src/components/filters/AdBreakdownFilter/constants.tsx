import { SelectOption, SelectProps } from '#/packages/ui';
import { Breakdown } from '#/src/types/Breakdown';
import { breakdownLabels } from '#/src/constants/breakdown';

export const BREAKDOWN_PROPERTIES = [
  Breakdown.AD_NAME,
  Breakdown.AD_ID,
  Breakdown.ADSET_NAME,
  Breakdown.CAMPAIGN_NAME,
  Breakdown.FACEBOOK_PAGE_ID
];

export const filedItems: SelectOption[] = BREAKDOWN_PROPERTIES.reduce(
  (acc, breakdown) => [
    ...acc,
    {
      label: breakdownLabels[breakdown],
      value: breakdown
    }
  ],
  [] as { label: string; value: Breakdown }[]
);

export const METRICS_ID = 'METRICS';

export const extraFieldItems: SelectOption[] = [
  {
    label: 'Performance metrics',
    value: METRICS_ID
  }
];
export const BASE_STRING_OPERATORS: SelectProps['options'] = [
  { label: 'equals', value: 'EQUALS' },
  { label: 'not equals', value: 'NOT_EQUALS' }
];
export const STRING_OPERATORS: SelectProps['options'] = [
  ...BASE_STRING_OPERATORS,
  { label: 'contains', value: 'CONTAINS' },
  { label: 'not contains', value: 'NOT_CONTAINS' }
];
export const NUMBER_OPERATORS: SelectProps['options'] = [
  { label: 'equals', value: 'EQUALS' },
  { label: 'greater', value: 'GREATER_THAN' },
  { label: 'greater or equals', value: 'GREATER_THAN_EQUAL' },
  { label: 'less', value: 'LESS_THAN' },
  { label: 'less or equals', value: 'LESS_THAN_EQUAL' }
];
export const CONJUNCTION_OPERATORS = [
  { label: 'and', value: 'AND' },
  { label: 'or', value: 'OR' }
];
export const defaultValue = {
  operator: 'AND',
  conditions: []
};
