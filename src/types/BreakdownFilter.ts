export interface BreakdownFilter {
  operator: string;
  conditions: BreakdownFilterCondition[];
}

interface BreakdownFilterCondition {
  fieldName: string;
  value: string;
  operator: string;
}
