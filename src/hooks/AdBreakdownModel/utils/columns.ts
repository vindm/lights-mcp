import { AdBreakdownSpecsColumn, AxisAssignment } from '#/src/types/AdBreakdownModel';

export const createColumn = (
  field?: Partial<AdBreakdownSpecsColumn> | AdBreakdownSpecsColumn['propertyName'],
  axis?: AxisAssignment
): AdBreakdownSpecsColumn | null => {
  if (!field) {
    return null;
  }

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

export const appendColumn = (
  columns: AdBreakdownSpecsColumn[],
  column?: AdBreakdownSpecsColumn | null
) => {
  if (column && !columns.some((c) => c.propertyName === column.propertyName)) {
    columns.push(column);
  }
};

export const createBaseColumn = (
  field?: Partial<AdBreakdownSpecsColumn> | AdBreakdownSpecsColumn['propertyName']
): AdBreakdownSpecsColumn | null => {
  if (!field) {
    return null;
  }

  if (typeof field === 'string') {
    field = {
      propertyName: field
    };
  }

  return {
    propertyName: field.propertyName ?? '',
    name: field.name ?? null,
    timeBucket: field.timeBucket ?? null,
    aggregationType: field.aggregationType ?? null
  } as AdBreakdownSpecsColumn;
};

export const createSeriesAxisColumn = (
  field?: Partial<AdBreakdownSpecsColumn> | AdBreakdownSpecsColumn['propertyName']
): AdBreakdownSpecsColumn | null => {
  const baseColumn = createBaseColumn(field);

  if (!baseColumn) {
    return null;
  }

  return {
    propertyName: baseColumn.propertyName ?? '',
    name: baseColumn.name ?? null,
    timeBucket: baseColumn.timeBucket ?? null,
    axisAssignment: AxisAssignment.SERIES,
    fromTableColumns: true,
    aggregationType: baseColumn.aggregationType ?? null
  };
};

export const createXAxisColumn = (
  field?: Partial<AdBreakdownSpecsColumn> | AdBreakdownSpecsColumn['propertyName']
): AdBreakdownSpecsColumn | null => {
  const baseColumn = createBaseColumn(field);

  if (!baseColumn) {
    return null;
  }

  return {
    propertyName: baseColumn.propertyName ?? '',
    name: baseColumn.name ?? null,
    timeBucket: baseColumn.timeBucket ?? null,
    axisAssignment: AxisAssignment.X,
    fromTableColumns: true,
    aggregationType: baseColumn.aggregationType ?? null
  };
};

export const createYAxisColumn = (
  field?: Partial<AdBreakdownSpecsColumn> | AdBreakdownSpecsColumn['propertyName']
): AdBreakdownSpecsColumn | null => {
  const baseColumn = createBaseColumn(field);

  if (!baseColumn) {
    return null;
  }

  return {
    propertyName: baseColumn.propertyName ?? '',
    name: baseColumn.name ?? null,
    timeBucket: baseColumn.timeBucket ?? null,
    axisAssignment: AxisAssignment.Y,
    fromTableColumns: true,
    aggregationType: baseColumn.aggregationType ?? null
  };
};

export const populateColumnsWithVisualizationColumns = (
  columns: AdBreakdownSpecsColumn[],
  visualizationColumns: (AdBreakdownSpecsColumn | string)[]
) => {
  return [
    ...columns,
    ...(visualizationColumns
      .map(createBaseColumn)
      .filter(
        (column) =>
          column && columns.every((tableColumn) => tableColumn.propertyName !== column.propertyName)
      ) as AdBreakdownSpecsColumn[])
  ];
};
