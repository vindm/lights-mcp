export interface Filter {
  operator: string;
  conditions: FilterCondition[];
}

interface FilterCondition {
  fieldName: string;
  value: string;
  operator: string;
}
