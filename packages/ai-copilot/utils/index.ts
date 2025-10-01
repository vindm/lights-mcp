import { ModelAction } from '#/packages/ai-copilot/utils/handleModelAction';
import { AdBreakdownSpecsPeriod, TimeBucket } from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { TIME_RANGE_TYPE } from '#/packages/model/types/TimeRangeType';

export function getLabel(action: ModelAction): string {
  switch (action.name) {
    case 'set_chart_type':
      return `Set chart type to ${formatChartType(action.chart_type)}`;
    case 'set_date_range':
      return formatDateRangeLabel(action.period, action.time_range_type, action.time_bucket);
    case 'set_breakdown':
      return `Set breakdown to ${action.breakdown_column}`;
    case 'set_sorting':
      return `Set sorting to ${action.sort.map((sort) => `${sort.propertyName} ${sort.direction}`).join(', ')}`;
    case 'set_filters': {
      const filters = action.filters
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
    case 'add_table_columns':
      return `Add columns to table: ${action.columns.join(', ')}`;
    case 'remove_table_columns':
      return `Remove columns from table: ${action.columns.join(', ')}`;
    case 'set_table_columns':
      return `Set table columns to: ${action.columns.join(', ')}`;
    case 'set_visualization_columns':
      return `Set visualization metrics to: ${action.columns.join(', ')}`;
    case 'add_visualization_columns':
      return `Add visualization metrics: ${action.columns.join(', ')}`;
    case 'remove_visualization_columns':
      return `Remove visualization metrics: ${action.columns.join(', ')}`;
    case 'set_ad_accounts':
      return `Change selected ad accounts: ${action.ad_account_ids.join(', ')}`;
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

export const groupMessagesByUser = (messages) => {
  const chunks: Array<{ id: string; messages: any[] }> = [];
  let currentChunk: any[] = [];

  messages.filter(Boolean).forEach((msg) => {
    if (msg.role === 'user') {
      if (currentChunk.length > 0) {
        chunks.push({ id: currentChunk[0].id, messages: currentChunk });
      }
      currentChunk = [msg];
    } else {
      currentChunk.push(msg);
    }
  });

  if (currentChunk.length > 0) {
    chunks.push({ id: currentChunk[0].id, messages: currentChunk });
  }

  return chunks;
};
