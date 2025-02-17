import { ModelFieldType } from '#/packages/model-field';
import { ChartType } from '#/src/types/ChartType';
import { setBreakdown } from '../setBreakdown';

describe('setBreakdown', () => {
  const mockModelData = {
    config: {
      selectedVisualization: ChartType.TABLE,
      breakdowns: ['existing_breakdown']
    },
    columns: [
      { propertyName: 'metric1', fieldType: ModelFieldType.MEASUREMENT },
      { propertyName: 'existing_breakdown', fieldType: ModelFieldType.DIMENSION }
    ],
    visualization: {
      columns: []
    }
  };

  const mockModelFieldsMap = new Map([
    ['metric1', { fieldType: ModelFieldType.MEASUREMENT }],
    ['existing_breakdown', { fieldType: ModelFieldType.DIMENSION }],
    ['new_breakdown', { fieldType: ModelFieldType.DIMENSION }]
  ]);

  it('should set single breakdown correctly', () => {
    const result = setBreakdown(mockModelData, 'new_breakdown', {
      allowedColumns: ['metric1'],
      modelFieldsMap: mockModelFieldsMap
    });

    expect(result.config.breakdown).toBe('new_breakdown');
    expect(result.config.breakdowns).toEqual(['new_breakdown']);
    expect(result.visualizations).toBeNull();
  });

  it('should handle multiple breakdowns', () => {
    const result = setBreakdown(mockModelData, ['breakdown1', 'breakdown2'], {
      allowedColumns: ['metric1'],
      modelFieldsMap: mockModelFieldsMap
    });

    expect(result.config.breakdown).toBe('breakdown1');
    expect(result.config.breakdowns).toEqual(['breakdown1', 'breakdown2']);
  });

  it('should filter out non-allowed metrics columns when allowedColumns is provided', () => {
    const result = setBreakdown(mockModelData, 'new_breakdown', {
      allowedColumns: [],
      modelFieldsMap: mockModelFieldsMap
    });

    const hasOnlyAllowedColumns = result.columns.every(
      (column) => column.propertyName !== 'metric1'
    );
    expect(hasOnlyAllowedColumns).toBe(true);
  });

  it('should filter out dimension columns based on modelFieldsMap', () => {
    const result = setBreakdown(mockModelData, 'new_breakdown', {
      modelFieldsMap: mockModelFieldsMap
    });

    const hasExtraDimensionColumns = result.columns.some(
      (column) =>
        mockModelFieldsMap.get(column.propertyName)?.fieldType === ModelFieldType.DIMENSION &&
        column.propertyName !== 'new_breakdown'
    );
    expect(hasExtraDimensionColumns).toBe(false);
  });

  it('should update visualization columns correctly', () => {
    const result = setBreakdown(mockModelData, 'new_breakdown', {
      modelFieldsMap: mockModelFieldsMap
    });

    expect(result.visualization).toBeDefined();
    expect(Array.isArray(result.visualization.columns)).toBe(true);
  });
});
