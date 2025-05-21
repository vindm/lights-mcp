export interface QueryResultItem {
  [prop: string]: any;
}

export interface AdBreakdownResult {
  workflowId: string;
  percentage: number;
  status: string;
  completed: boolean;
  result: QueryResultItem[];
}
