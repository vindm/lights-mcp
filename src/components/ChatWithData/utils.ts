import { IChatAction } from '#/src/components/ChatWithData/types';
import { AdBreakdownSpecsPeriod, TimeBucket } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import { TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';

export function getLabel(action: IChatAction): string {
  switch (action.name) {
    case 'setChartType':
      return `Set chart type to ${formatChartType(action.args[0] as ChartType)}`;
    case 'setDateRange':
      return formatDateRangeLabel(action.args[0], action.args[1], action.args[2]);
    case 'setBreakdown':
      return `Set breakdown to ${action.args[0]}`;
    case 'setSorting':
      return `Set sorting to ${action.args[0].map((sort) => `${sort.propertyName} ${sort.direction}`).join(', ')}`;
    case 'setFilters': {
      const filters = action.args[0]
        .map((x) =>
          x.conditions
            .map((filter) => `${filter.propertyName} ${filter.operator} ${filter.value}`)
            .join(', ')
        )
        .join('. ');

      if (filters.length === 0) {
        return 'Remove all filters';
      }
      return `Set filters to ${filters}`;
    }
    case 'addColumns':
      return `Add columns to table: ${(action.args[0] as string[]).join(', ')}`;
    case 'removeColumns':
      return `Remove columns from table: ${(action.args[0] as string[]).join(', ')}`;
    case 'addVisualizationYColumns':
      return `Add columns to visualization: ${(action.args[0] as string[]).join(', ')}`;
    case 'removeVisualizationYColumns':
      return `Remove columns from visualization: ${(action.args[0] as string[]).join(', ')}`;
    case 'setAdsAccountId':
      return `Change selected ad accounts: ${(action.args[0] as string[]).join(', ')}`;
    default:
      return `Unknown action: ${action.name}`;
  }
}

function formatChartType(chartType: ChartType): string {
  return chartType.toLowerCase().replace('_', ' ');
}

function formatDateRangeLabel(
  period: AdBreakdownSpecsPeriod | null,
  timeRangeType: TIME_RANGE_TYPE | null,
  timeBucket: TimeBucket | null
): string {
  if (period) {
    return `Set date range from ${period.start} to ${period.end}`;
  } else if (timeRangeType) {
    return `Set date range to ${timeRangeType.toLowerCase().replace('_', ' ')}`;
  } else if (timeBucket) {
    return `Set time breakdown to ${timeBucket.toLowerCase()}`;
  } else {
    return 'Set date range (invalid arguments)';
  }
}
