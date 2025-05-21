import {
  getAllLimitedVisualizationColumns,
  getLimitedVisualizationConfigColumns,
  getVisualizationAxisColumns
} from '#/packages/model/hooks/AdBreakdownModel/visualization/columns/getVisualizationAxisColumns';
import {
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn,
  AxisAssignment
} from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';

describe('getVisualizationAxisColumns', () => {
  it('should return an empty array if columns is empty', () => {
    const result = getVisualizationAxisColumns([], AxisAssignment.X);
    expect(result).toEqual([]);
  });

  it('should return columns that match the axis assignment', () => {
    const columns: AdBreakdownSpecsColumn[] = [
      // @ts-expect-error - we don't need to provide all properties
      { axisAssignment: AxisAssignment.X, propertyName: 'col1' },
      // @ts-expect-error - we don't need to provide all properties
      { axisAssignment: AxisAssignment.Y, propertyName: 'col2' }
    ];
    const result = getVisualizationAxisColumns(columns, AxisAssignment.X);
    expect(result).toEqual([{ axisAssignment: AxisAssignment.X, propertyName: 'col1' }]);
  });

  it('should return an empty array if no columns match the axis assignment', () => {
    const columns: AdBreakdownSpecsColumn[] = [
      // @ts-expect-error - we don't need to provide all properties
      { axisAssignment: AxisAssignment.Y, propertyName: 'col1' }
    ];
    const result = getVisualizationAxisColumns(columns, AxisAssignment.X);
    expect(result).toEqual([]);
  });
});

describe('getLimitedVisualizationConfigColumns', () => {
  it('should return an empty array if specs.visualization.config is empty', () => {
    const specs: AdBreakdownSpecs = {
      // @ts-expect-error - we don't need to provide all properties
      config: { selectedVisualization: ChartType.BAR },
      // @ts-expect-error - we don't need to provide all properties
      visualization: { config: {}, columns: [] }
    };
    const result = getLimitedVisualizationConfigColumns(specs, AxisAssignment.X);
    expect(result).toEqual([]);
  });

  it('should return filtered columns based on limited keys', () => {
    const specs: AdBreakdownSpecs = {
      // @ts-expect-error - we don't need to provide all properties
      config: { selectedVisualization: ChartType.BAR },
      visualization: {
        config: {
          // @ts-expect-error - we don't need to provide all properties
          X: { group1: { keys: ['col1'] } },
          // @ts-expect-error - we don't need to provide all properties
          Y: { group2: { keys: ['col2'] } }
        },
        columns: [
          // @ts-expect-error - we don't need to provide all properties
          { axisAssignment: AxisAssignment.X, propertyName: 'col1' },
          // @ts-expect-error - we don't need to provide all properties
          { axisAssignment: AxisAssignment.Y, propertyName: 'col2' }
        ]
      }
    };

    const result = getLimitedVisualizationConfigColumns(specs, AxisAssignment.X);
    expect(result).toEqual([{ axisAssignment: AxisAssignment.X, propertyName: 'col1' }]);
  });
});

describe('getAllLimitedVisualizationColumns', () => {
  it('should return an empty array if specs.visualization.columns is empty', () => {
    const specs: AdBreakdownSpecs = {
      // @ts-expect-error - we don't need to provide all properties
      config: { selectedVisualization: ChartType.BAR },
      // @ts-expect-error - we don't need to provide all properties
      visualization: { config: {}, columns: [] }
    };
    const result = getAllLimitedVisualizationColumns(specs);
    expect(result).toEqual([]);
  });

  it('should return all limited visualization columns', () => {
    const specs: AdBreakdownSpecs = {
      // @ts-expect-error - we don't need to provide all properties
      config: { selectedVisualization: ChartType.BAR },
      visualization: {
        config: {
          // @ts-expect-error - we don't need to provide all properties
          X: { group1: { keys: ['col1'] } },
          // @ts-expect-error - we don't need to provide all properties
          Y: { group2: { keys: ['col2'] } },
          // @ts-expect-error - we don't need to provide all properties
          SERIES: { group3: { keys: ['col3'] } }
        },
        columns: [
          // @ts-expect-error - we don't need to provide all properties
          { axisAssignment: AxisAssignment.X, propertyName: 'col1' },
          // @ts-expect-error - we don't need to provide all properties
          { axisAssignment: AxisAssignment.Y, propertyName: 'col2' },
          // @ts-expect-error - we don't need to provide all properties
          { axisAssignment: AxisAssignment.SERIES, propertyName: 'col3' }
        ]
      }
    };
    const result = getAllLimitedVisualizationColumns(specs);
    expect(result).toEqual([
      { axisAssignment: AxisAssignment.X, propertyName: 'col1' },
      { axisAssignment: AxisAssignment.Y, propertyName: 'col2' },
      { axisAssignment: AxisAssignment.SERIES, propertyName: 'col3' }
    ]);
  });
});
