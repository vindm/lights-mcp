export interface QueryResultItem {
  [prop: string]: any;
}

export enum AdBreakdownResultStatus {
  COMPLETED = 'COMPLETED',
  FETCHING_INSIGHTS = 'FETCHING_INSIGHTS',
  ANALYZING_CREATIVES = 'ANALYZING_CREATIVES',
  CREATIVE_BREAKDOWN_OUT_OF_RANGE = 'CREATIVE_BREAKDOWN_OUT_OF_RANGE',
  NOT_SET = 'NOT_SET'
}

export interface AdBreakdownResult {
  workflowId: string;
  percentage: number;
  status: AdBreakdownResultStatus;
  completed: boolean;
  result: QueryResultItem[];
}
