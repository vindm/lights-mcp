import { AdBreakdownSpecsColumn, AxisAssignment } from '#/src/types/AdBreakdownModel';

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

export const appendColumn = (columns: AdBreakdownSpecsColumn[], column: AdBreakdownSpecsColumn) => {
  if (!columns.some((c) => c.propertyName === column.propertyName)) {
    columns.push(column);
  }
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
