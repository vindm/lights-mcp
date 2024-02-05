import { getLocalTimeZone, parseDate, today } from '@internationalized/date';
import { objectHash } from '#/packages/ui/src/utils/objectHash';
import {
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn,
  AxisAssignment
} from '#/src/types/AdBreakdownModel';
import { Breakdown } from '#/src/types/Breakdown';

export function createPeriod(period: { start: string; end: string }) {
  return { start: parseDate(period.start), end: parseDate(period.end) };
}

export function createInterval(days: number) {
  const t = today(getLocalTimeZone());
  return { start: t.subtract({ days }).toString(), end: t.toString() };
}

export const createColumn = (
  field: Partial<AdBreakdownSpecsColumn> | AdBreakdownSpecsColumn['propertyName'],
  axis?: AxisAssignment
): AdBreakdownSpecsColumn => {
  if (axis === AxisAssignment.X) {
    return createXAxisColumn(field);
  }
  if (axis === AxisAssignment.Y) {
    return createYAxisColumn(field);
  }
  if (axis === AxisAssignment.SERIES) {
    return createSeriesAxisColumn(field);
  }
  return createBaseColumn(field);
};

export const createBaseColumn = (
  field: Partial<AdBreakdownSpecsColumn> | AdBreakdownSpecsColumn['propertyName']
): AdBreakdownSpecsColumn => {
  if (typeof field === 'string') {
    field = {
      propertyName: field
    };
  }

  return {
    ...field,
    name: field.name ?? null,
    timeBucket: field.timeBucket ?? null,
    aggregationType: field.aggregationType ?? null
  } as AdBreakdownSpecsColumn;
};

export const createSeriesAxisColumn = (
  field: Partial<AdBreakdownSpecsColumn> | AdBreakdownSpecsColumn['propertyName']
): AdBreakdownSpecsColumn => {
  return {
    ...createBaseColumn(field),
    fromTableColumns: true,
    axisAssignment: AxisAssignment.SERIES
  };
};

export const createXAxisColumn = (
  field: Partial<AdBreakdownSpecsColumn> | AdBreakdownSpecsColumn['propertyName']
): AdBreakdownSpecsColumn => {
  return {
    ...createBaseColumn(field),
    fromTableColumns: true,
    axisAssignment: AxisAssignment.X
  };
};

export const createYAxisColumn = (
  field: Partial<AdBreakdownSpecsColumn> | AdBreakdownSpecsColumn['propertyName']
): AdBreakdownSpecsColumn => {
  return {
    ...createBaseColumn(field),
    fromTableColumns: true,
    axisAssignment: AxisAssignment.Y
  };
};

export const appendColumn = (columns: AdBreakdownSpecsColumn[], column: AdBreakdownSpecsColumn) => {
  if (!columns.some((c) => c.propertyName === column.propertyName)) {
    columns.push(column);
  }
};
export const getAxisColumns = (columns: AdBreakdownSpecsColumn[], axis: AxisAssignment) => {
  return columns.filter((column) => column.axisAssignment === axis);
};
export const getSpecsHash = (specs: Partial<AdBreakdownSpecs>) =>
  objectHash({
    config: specs.config,
    columns: specs.columns,
    visualizations: specs.visualizations
  });
export const shouldIncludeThumbnail = (breakdown: Breakdown) =>
  [Breakdown.AD_ID, Breakdown.AD_NAME, Breakdown.VIDEO_ASSET, Breakdown.IMAGE_ASSET].includes(
    breakdown
  );
