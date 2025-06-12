import { AdBreakdownSpecsPeriod, TimeBucket } from '#/packages/model/types/AdBreakdownModel';
import { CUSTOM_LAST_UNIT } from '#/packages/model/types/CustomLastUnitType';
import { TIME_RANGE_TYPE } from '#/packages/model/types/TimeRangeType';

export interface WorkspaceWidget {
  id: string;
  workspaceId: string;
  name: string;
  widgets: string[];
  adAccountIds: string[];
  timeBucket: TimeBucket;
  timeRangeType: TIME_RANGE_TYPE;
  periodSpec?: AdBreakdownSpecsPeriod;
  customLast?: { n: number; unit: CUSTOM_LAST_UNIT };
  customSince?: { start: string };
}

export type CreateWorkspaceWidgetRequest = Omit<WorkspaceWidget, 'id'>;
export type UpdateWorkspaceWidgetRequest = Partial<Omit<WorkspaceWidget, 'id' | 'workspaceId'>>;
