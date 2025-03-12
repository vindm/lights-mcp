import {
  AdBreakdownModel,
  AdBreakdownModelSetters,
  AdBreakdownSpecsFilter,
  AxisAssignment
} from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import { COMPARE_RANGE_TYPE, TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';

export type ModelAction = {
  name: string;
  [key: string]: any;
};

function getCurrentYColumns(model: AdBreakdownModel) {
  return (
    model.modelData.visualization?.columns
      ?.filter((col) => col.axisAssignment === AxisAssignment.Y)
      ?.map((col) => col.propertyName) || []
  );
}

export function handleModelAction(model: AdBreakdownModel, action: ModelAction) {
  console.log('action', action);
  switch (action.name) {
    case 'set_chart_type':
      console.log('set_chart_type', action.chart_type);
      model.setChartType(action.chart_type as ChartType);
      break;

    case 'set_ad_accounts':
      model.setAdsAccountId(action.ad_account_ids);
      break;

    case 'set_date_range':
      model.setDateRange(
        action.period,
        action.time_range_type as TIME_RANGE_TYPE,
        action.time_bucket,
        undefined,
        action.custom_last,
        action.custom_since
      );
      break;

    case 'set_breakdown':
      model.setBreakdown(action.breakdown_column, { allowedColumns: [] });
      break;

    case 'set_sorting':
      model.setSorting(action.sort);
      break;

    case 'set_filters':
      model.setFilters(action.filters as AdBreakdownSpecsFilter[]);
      break;

    case 'set_table_columns':
      model.setTableColumns(
        action.columns.map((col: string) => ({
          propertyName: col,
          name: null,
          aggregationType: null,
          timeBucket: null
        }))
      );
      break;

    case 'add_table_columns':
      model.addTableColumns(action.columns);
      break;

    case 'remove_table_columns':
      model.removeTableColumns(action.columns);
      break;

    case 'set_visualization_columns':
      model.setVisualizationColumns(action.columns, AxisAssignment.Y);
      break;

    case 'add_visualization_columns':
      model.setVisualizationColumns(
        [...getCurrentYColumns(model), ...action.columns],
        AxisAssignment.Y
      );
      break;

    case 'remove_visualization_columns':
      model.setVisualizationColumns(
        getCurrentYColumns(model).filter((col) => !action.columns.includes(col)),
        AxisAssignment.Y
      );
      break;

    case 'enable_compare':
      model.setDateRange(
        model.modelData.config.period,
        model.modelData.config.timeRangeType,
        null,
        {
          period: null,
          timeRangeType: COMPARE_RANGE_TYPE.PREVIOUS_PERIOD
        },
        model.modelData.config.customLast,
        model.modelData.config.customSince
      );
      break;

    case 'disable_compare':
      model.setDateRange(
        model.modelData.config.period,
        model.modelData.config.timeRangeType,
        null,
        undefined,
        model.modelData.config.customLast,
        model.modelData.config.customSince
      );
      break;

    default:
      throw new Error(`Unknown action: ${action.name}`);
  }
}
