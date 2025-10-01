import { CalendarDate, getLocalTimeZone, parseDate, today } from '@internationalized/date';
import {
  Suggestion,
  processNamingBreakdownResult
} from '#/packages/custom-dimension/queries/useNamingBreakdownQuery';
import { CustomDimension } from '#/packages/custom-dimension/types/CustomDimension';
import {
  AdBreakdownModel,
  AdBreakdownSpecsFilter,
  AxisAssignment
} from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { CUSTOM_LAST_UNIT } from '#/packages/model/types/CustomLastUnitType';
import { COMPARE_RANGE_TYPE, TIME_RANGE_TYPE } from '#/packages/model/types/TimeRangeType';
import { Subscription } from '../../subscription/types/subscription';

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

export class SubscriptionValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'SubscriptionError';
  }
}

export function handleModelAction(
  model: AdBreakdownModel,
  action: ModelAction,
  subscription?: Subscription
) {
  // Check if user has paid subscription features
  const hasPaid = subscription?.paid || false;
  let customDimension: Suggestion | null = null;
  let customDimensionResult: Partial<CustomDimension> | null = null;

  switch (action.name) {
    case 'set_chart_type':
      model.setChartType(action.chart_type as ChartType);
      break;

    case 'set_ad_accounts':
      // Restrict multiple account selection for free users
      if (!hasPaid && action.ad_account_ids?.length > 1) {
        throw new SubscriptionValidationError(
          'Multiple account selection is only available in paid plans'
        );
      }
      model.setAdsAccountId(action.ad_account_ids);
      break;

    case 'set_date_range':
      validateDateRange(
        action.period,
        action.time_range_type as TIME_RANGE_TYPE,
        action.custom_last,
        action.custom_since,
        hasPaid,
        subscription?.limits.daysInDateRange
      );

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
      model.setBreakdown(action.breakdown_column);
      break;

    case 'set_multiple_breakdowns':
      model.setBreakdown(action.breakdown_columns);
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

    case 'set_custom_groups':
      if (!hasPaid) {
        throw new SubscriptionValidationError('Custom groups are only available in paid plans');
      }

      customDimension = action.custom_dimension as Suggestion;
      customDimensionResult = processNamingBreakdownResult(customDimension, {
        tag: 'custom_group',
        adAccountIds: model.modelData.config.adsAccountIds
      });

      model.setBreakdown([customDimensionResult]);
      break;

    case 'enable_compare':
      if (!hasPaid) {
        throw new SubscriptionValidationError('Compare feature is only available in paid plans');
      }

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

function createValidationPeriod(
  period: { start: string; end: string } | null,
  timeRangeType: TIME_RANGE_TYPE,
  customLast?: { n: number; unit: CUSTOM_LAST_UNIT },
  customSince?: { start: string }
): { start: CalendarDate; end: CalendarDate } | null {
  const todayDate = today(getLocalTimeZone());

  // Handle custom since
  if (timeRangeType === TIME_RANGE_TYPE.CUSTOM_SINCE && customSince?.start) {
    return {
      start: parseDate(customSince.start),
      end: todayDate
    };
  }

  // Handle custom last
  if (timeRangeType === TIME_RANGE_TYPE.CUSTOM_LAST && customLast) {
    const { n, unit } = customLast;
    let days = n;

    switch (unit) {
      case CUSTOM_LAST_UNIT.DAY:
        days = n;
        break;
      case CUSTOM_LAST_UNIT.WEEK:
        days = n * 7;
        break;
      case CUSTOM_LAST_UNIT.MONTH:
        days = n * 30; // approximation
        break;
      case CUSTOM_LAST_UNIT.YEAR:
        days = n * 365; // approximation
        break;
    }

    return {
      start: todayDate.subtract({ days }),
      end: todayDate
    };
  }

  if (timeRangeType === TIME_RANGE_TYPE.CUSTOM && period) {
    return {
      start: parseDate(period.start),
      end: parseDate(period.end)
    };
  }

  // Handle predefined ranges
  switch (timeRangeType) {
    case TIME_RANGE_TYPE.LAST_7_DAYS:
      return {
        start: todayDate.subtract({ days: 7 }),
        end: todayDate
      };
    case TIME_RANGE_TYPE.LAST_14_DAYS:
      return {
        start: todayDate.subtract({ days: 14 }),
        end: todayDate
      };
    case TIME_RANGE_TYPE.LAST_30_DAYS:
      return {
        start: todayDate.subtract({ days: 30 }),
        end: todayDate
      };
    case TIME_RANGE_TYPE.LAST_90_DAYS:
      return {
        start: todayDate.subtract({ days: 90 }),
        end: todayDate
      };
    case TIME_RANGE_TYPE.PREVIOUS_WEEK: {
      const endOfWeek = todayDate.subtract({ weeks: 1 });
      return {
        start: endOfWeek.subtract({ days: 6 }),
        end: endOfWeek
      };
    }
    case TIME_RANGE_TYPE.PREVIOUS_MONTH: {
      const startOfMonth = todayDate.subtract({ months: 1 }).set({ day: 1 });
      return {
        start: startOfMonth,
        end: startOfMonth.add({ months: 1 }).subtract({ days: 1 })
      };
    }
    case TIME_RANGE_TYPE.THIS_WEEK: {
      return {
        start: todayDate.subtract({ days: 6 }),
        end: todayDate
      };
    }
    case TIME_RANGE_TYPE.THIS_MONTH:
      return {
        start: parseDate(`${todayDate.year}-${todayDate.month.toString().padStart(2, '0')}-01`),
        end: todayDate
      };
    default:
      return null;
  }
}

function validateDateRange(
  period: { start: string; end: string } | null,
  timeRangeType: TIME_RANGE_TYPE,
  customLast?: { n: number; unit: CUSTOM_LAST_UNIT },
  customSince?: { start: string },
  hasPaid?: boolean,
  daysInDateRange = 30
) {
  if (hasPaid) return;

  const selectedPeriod = createValidationPeriod(period, timeRangeType, customLast, customSince);

  if (!selectedPeriod) return;

  const todayDate = today(getLocalTimeZone());
  const daysFromToday = todayDate.compare(selectedPeriod.start); // Changed to check start date

  if (daysFromToday > daysInDateRange) {
    throw new SubscriptionValidationError(
      `Only data from the last ${daysInDateRange} days is available in free plans`
    );
  }
}
