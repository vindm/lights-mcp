import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { ModelField } from '#/packages/model-field';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { Workspace } from '#/packages/workspace/types/Workspace';
import { LOGICAL_OPERATOR } from '#/src/components/filters/filter/enums';
import { AdBreakdownSpecsFilterCondition } from '#/src/types/AdBreakdownModel';

export enum CustomDimensionType {
  EXTRACT_EXPRESSION = 'EXTRACT_EXPRESSION',
  GROUP_EXPRESSION = 'GROUP_EXPRESSION',
  SIMPLIFIED_EXPRESSION = 'SIMPLIFIED_EXPRESSION'
}

export type CustomDimension = Pick<
  ModelField,
  | 'name'
  | 'groupName'
  | 'description'
  | 'fieldType'
  | 'renderFormat'
  | 'goalDirection'
  | 'sql'
  | 'visible'
> & {
  id: string;
  propertyName: Breakdown;
  workspaceId?: Workspace['id'];
} & {
  breakdownType: CustomDimensionType;
  expressions: DimensionFilterExpression[];
};

export type CustomBreakdown = Pick<CustomDimension, 'name' | 'propertyName' | 'expressions'>;

export type DimensionSqlExpression = {
  id?: string;
  type?: string;
  expression: string;
  rule: DimensionRuleSpec;
};

export type DimensionFilterExpression = {
  id?: string;
  type?: string;
  groupName: string;
  rules: DimensionRuleSpec[];
};

export type DimensionRuleSpec = {
  operator: LOGICAL_OPERATOR;
  conditions: AdBreakdownSpecsFilterCondition[];
  adAccountIds: AdsAccount['id'][];
};
