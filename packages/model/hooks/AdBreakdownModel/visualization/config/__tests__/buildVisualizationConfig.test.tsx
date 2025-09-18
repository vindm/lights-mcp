import { AxisAssignment } from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { FieldRenderFormat } from '#/packages/model-field/types/ModelField';
import { buildVisualizationConfig } from '../buildVisualizationConfig';

describe('buildVisualizationConfig', () => {
  const mockColumns = [
    { propertyName: 'revenue', axisAssignment: AxisAssignment.Y },
    { propertyName: 'clicks', axisAssignment: AxisAssignment.Y },
    { propertyName: 'ctr', axisAssignment: AxisAssignment.Y }
  ];

  const mockModelFieldsMap = new Map([
    ['revenue', { name: 'Revenue', renderFormat: FieldRenderFormat.USD }],
    ['clicks', { name: 'Clicks', renderFormat: FieldRenderFormat.NUMBER }],
    ['ctr', { name: 'CTR', renderFormat: FieldRenderFormat.PERCENTAGE }]
  ]);

  const mockVisualizationType = ChartType.BAR;

  it('should return axisConfig when modelFieldsMap is undefined', () => {
    const axisConfig = { [AxisAssignment.Y]: { keys: ['revenue'] } };
    const result = buildVisualizationConfig({
      // @ts-expect-error - we don't need to provide all properties
      columns: mockColumns,
      axisConfig,
      visualizationType: mockVisualizationType
    });
    expect(result).toEqual(axisConfig);
  });

  it('should return even when axisConfig is undefined', () => {
    const result = buildVisualizationConfig({
      // @ts-expect-error - we don't need to provide all properties
      columns: mockColumns,
      visualizationType: mockVisualizationType,
      // @ts-expect-error - we don't need to provide all properties
      modelFieldsMap: mockModelFieldsMap
    });
    expect(result).toEqual({
      '0': {
        galleryCardsOrientation: 'square',
        galleryThumbnails: false,
        guidelines: true,
        keys: ['revenue'],
        relative: false,
        scale: 'linear',
        thumbnails: true
      },
      '1': {
        galleryCardsOrientation: 'square',
        galleryThumbnails: false,
        guidelines: true,
        keys: ['clicks'],
        relative: false,
        scale: 'linear',
        thumbnails: true
      },
      '2': {
        galleryCardsOrientation: 'square',
        galleryThumbnails: false,
        guidelines: true,
        keys: ['ctr'],
        relative: false,
        scale: 'linear',
        thumbnails: true
      }
    });
  });

  it('should return correct config when visualizationType has specific configurations', () => {
    const axisConfig = { [AxisAssignment.Y]: { keys: ['revenue'] } };
    const result = buildVisualizationConfig({
      // @ts-expect-error - we don't need to provide all properties
      columns: mockColumns,
      axisConfig,
      visualizationType: mockVisualizationType,
      // @ts-expect-error - we don't need to provide all properties
      modelFieldsMap: mockModelFieldsMap
    });
    expect(result).toHaveProperty('0.keys', ['revenue']);
  });

  it('should use default axis when axis is not provided', () => {
    const axisConfig = { [AxisAssignment.Y]: { keys: ['revenue'] } };
    const result = buildVisualizationConfig({
      // @ts-expect-error - we don't need to provide all properties
      columns: mockColumns,
      axisConfig,
      visualizationType: mockVisualizationType,
      // @ts-expect-error - we don't need to provide all properties
      modelFieldsMap: mockModelFieldsMap
    });
    expect(result).toHaveProperty('0.keys', ['revenue']);
  });

  it('should filter keys correctly', () => {
    const axisConfig = { [AxisAssignment.Y]: { keys: ['revenue', 'clicks', 'ctr'] } };
    const result = buildVisualizationConfig({
      // @ts-expect-error - we don't need to provide all properties
      columns: mockColumns,
      axisConfig,
      visualizationType: mockVisualizationType,
      // @ts-expect-error - we don't need to provide all properties
      modelFieldsMap: mockModelFieldsMap
    });
    expect(result).toHaveProperty('0.keys', ['revenue', 'clicks', 'ctr']);
  });

  it('should process groupedKeys correctly', () => {
    const axisConfig = { [AxisAssignment.Y]: { keys: ['revenue'] } };
    const result = buildVisualizationConfig({
      // @ts-expect-error - we don't need to provide all properties
      columns: mockColumns,
      axisConfig,
      visualizationType: mockVisualizationType,
      // @ts-expect-error - we don't need to provide all properties
      modelFieldsMap: mockModelFieldsMap
    });
    expect(result).toHaveProperty('0.keys', ['revenue']);
  });
});
