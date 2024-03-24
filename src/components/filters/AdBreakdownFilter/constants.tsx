import { Breakdown } from '#/src/types/Breakdown';
import {
  NUMERIC_COMPARISON,
  STRING_COMPARISON
} from '#/src/components/filters/AdBreakdownFilter/enums';
import { FieldRenderFormat } from '#/src/types/ModelField';

export const NUMERIC_FORMATS = [
  FieldRenderFormat.USD,
  FieldRenderFormat.PERCENTAGE,
  FieldRenderFormat.NUMBER,
  FieldRenderFormat.FLOAT
];

export const METRICS_ID = 'METRICS';
export const FIELDS_ID = 'FIELDS';

export const BREAKDOWN_FIELDS = [
  Breakdown.AD_NAME,
  Breakdown.AD_ID,
  Breakdown.ADSET_NAME,
  Breakdown.CAMPAIGN_NAME,
  Breakdown.FACEBOOK_PAGE_ID
];

export const NUMERIC_OPERATOR_MATH_LABELS = {
  [NUMERIC_COMPARISON.EQUALS]: '=',
  [NUMERIC_COMPARISON.GREATER_THAN]: '>',
  [NUMERIC_COMPARISON.GREATER_THAN_EQUAL]: '>=',
  [NUMERIC_COMPARISON.LESS_THAN]: '<',
  [NUMERIC_COMPARISON.LESS_THAN_EQUAL]: '<='
};

export const NUMERIC_OPERATOR_LABELS = {
  [NUMERIC_COMPARISON.EQUALS]: 'equals',
  [NUMERIC_COMPARISON.GREATER_THAN]: 'greater',
  [NUMERIC_COMPARISON.GREATER_THAN_EQUAL]: 'greater or equals',
  [NUMERIC_COMPARISON.LESS_THAN]: 'less',
  [NUMERIC_COMPARISON.LESS_THAN_EQUAL]: 'less or equals'
};

export const STRING_OPERATOR_LABELS = {
  [STRING_COMPARISON.EQUALS]: 'equals',
  [STRING_COMPARISON.NOT_EQUALS]: 'not equals',
  [STRING_COMPARISON.CONTAINS]: 'contains',
  [STRING_COMPARISON.NOT_CONTAINS]: 'not contains'
};
