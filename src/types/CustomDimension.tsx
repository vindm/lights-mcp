import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { Workspace } from '#/packages/workspace/types/Workspace';
import { LOGICAL_OPERATOR } from '#/src/components/filters/AdBreakdownFilter/enums';
import { AdBreakdownSpecsFilterCondition } from '#/src/types/AdBreakdownModel';

export enum CustomDimensionType {
  EXTRACT_EXPRESSION = 'EXTRACT_EXPRESSION',
  GROUP_EXPRESSION = 'GROUP_EXPRESSION'
}

export type CustomDimension = {
  id: string;
  name: string;
  description?: string;
  workspaceId: Workspace['id'];
  propertyName: string;
} & (
  | {
      breakdownType: CustomDimensionType.EXTRACT_EXPRESSION;
      expressions: DimensionSqlExpression[];
    }
  | {
      breakdownType: CustomDimensionType.GROUP_EXPRESSION;
      expressions: DimensionFilterExpression[];
    }
);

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
  adAccountId: AdsAccount['id'];
  adAccountIds: AdsAccount['id'][];
  operator: LOGICAL_OPERATOR;
  conditions: AdBreakdownSpecsFilterCondition[];
};
