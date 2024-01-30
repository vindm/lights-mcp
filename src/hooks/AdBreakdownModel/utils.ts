import { getLocalTimeZone, parseDate, today } from '@internationalized/date';
import { AdBreakdownSpecsColumn, AxisAssignment } from '#/src/types/AdBreakdownModel';

export function createPeriod(period: { start: string; end: string }) {
  return { start: parseDate(period.start), end: parseDate(period.end) };
}

export function createInterval(days: number) {
  const t = today(getLocalTimeZone());
  return { start: t.subtract({ days }).toString(), end: t.toString() };
}

export const createColumn = (
  field: Partial<AdBreakdownSpecsColumn> | AdBreakdownSpecsColumn['propertyName']
): AdBreakdownSpecsColumn => {
  if (typeof field === 'string') {
    field = {
      propertyName: field,
      name: null,
      timeBucket: null,
      aggregationType: null
    };
  }

  return {
    ...field
  } as AdBreakdownSpecsColumn;
};

export const createVisualizationColumn = (
  field: Partial<AdBreakdownSpecsColumn> | AdBreakdownSpecsColumn['propertyName']
): AdBreakdownSpecsColumn => {
  return {
    ...createColumn(field),
    fromTableColumns: true,
    axisAssignment: AxisAssignment.SERIES
  };
};

export const appendColumn = (columns: AdBreakdownSpecsColumn[], column: AdBreakdownSpecsColumn) => {
  if (!columns.some((c) => c.propertyName === column.propertyName)) {
    columns.push(column);
  }
};
