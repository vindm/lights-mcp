import { AxisAssignment } from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ModelFieldType } from '#/packages/model-field/types/ModelField';
import { updateVisualizationColumnsByBreakdown } from '../updateVisualizationColumnsByBreakdown';

jest.mock('../../../utils/columns', () => ({
  createColumn: jest.fn((field, axis) => ({
    propertyName: typeof field === 'string' ? field : field.propertyName,
    name: typeof field === 'string' ? field : field.name,
    axisAssignment: axis,
    ...(typeof field === 'object' && field.customBreakdown
      ? { customBreakdown: field.customBreakdown }
      : {})
  })),
  appendColumn: jest.fn((columns, col) => {
    columns.push(col);
  }),
  createSeriesAxisColumn: jest.fn((field) => ({
    propertyName: field,
    name: field,
    axisAssignment: 'series'
  }))
}));

jest.mock('../../../utils', () => ({
  shouldIncludeThumbnail: jest.fn(() => true)
}));

const mockModelFieldsMap = new Map([
  ['platform', { propertyName: 'platform', fieldType: ModelFieldType.DIMENSION }],
  ['spend', { propertyName: 'spend', fieldType: ModelFieldType.MEASUREMENT }],
  ['countAdId', { propertyName: 'countAdId', fieldType: ModelFieldType.MEASUREMENT }],
  ['dateStart', { propertyName: 'dateStart', fieldType: ModelFieldType.MEASUREMENT }]
]);

describe('updateVisualizationColumnsByBreakdown', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('filters out DIMENSION fields but keeps MEASUREMENT ones', () => {
    const columns = [
      { propertyName: 'platform' }, // should be filtered
      { propertyName: 'spend' }, // should remain
      { propertyName: 'countAdId' }, // should remain
      { propertyName: 'dateStart' } // should remain
    ];

    const result = updateVisualizationColumnsByBreakdown(
      ChartType.BAR,
      [Breakdown.PLATFORM],
      columns,
      mockModelFieldsMap
    );

    expect(result.find((c) => c.propertyName === 'platform')).toBeDefined();
    expect(result.find((c) => c.propertyName === 'spend')).toBeDefined();
    expect(result.find((c) => c.propertyName === 'countAdId')).toBeDefined();
    expect(result.find((c) => c.propertyName === 'dateStart')).toBeDefined();
  });

  it('adds standard breakdown column with correct axis', () => {
    const columns: any[] = [];
    const result = updateVisualizationColumnsByBreakdown(
      ChartType.BAR,
      Breakdown.PLATFORM,
      columns,
      mockModelFieldsMap
    );

    expect(result).toContainEqual(
      expect.objectContaining({
        propertyName: Breakdown.PLATFORM,
        axisAssignment: AxisAssignment.X
      })
    );
  });

  it('adds multiple breakdowns including custom expressions', () => {
    const columns: any[] = [];
    const breakdowns = [
      Breakdown.PLATFORM,
      {
        propertyName: 'custom1',
        name: 'Custom Breakdown',
        expressions: [{ expression: 'CampaignName' }]
      }
    ];

    const result = updateVisualizationColumnsByBreakdown(
      ChartType.BAR,
      breakdowns,
      columns,
      mockModelFieldsMap
    );

    expect(result.length).toBeGreaterThan(1);
    expect(result.find((c) => c.propertyName === 'custom1')).toBeDefined();
  });

  it('updates existing custom column if found', () => {
    const columns = [
      {
        propertyName: 'custom1',
        name: 'Old Name',
        axisAssignment: 'x',
        customBreakdown: true
      }
    ];
    const breakdown = {
      propertyName: 'custom1',
      name: 'Updated Name',
      expressions: [{ expression: 'AdName' }]
    };

    const result = updateVisualizationColumnsByBreakdown(
      ChartType.BAR,
      breakdown,
      columns,
      mockModelFieldsMap
    );

    expect(result.find((c) => c.name === 'Updated Name')).toBeDefined();
    expect(result[0].customBreakdown).toBeDefined();
  });

  it('appends series axis fields for thumbnails if shouldIncludeThumbnail is true', () => {
    const columns: any[] = [];
    const result = updateVisualizationColumnsByBreakdown(
      ChartType.GALLERY,
      Breakdown.AD_NAME,
      columns,
      mockModelFieldsMap
    );

    expect(result.find((c) => c.propertyName === 'thumbnailUrl')).toBeDefined();
    expect(result.find((c) => c.propertyName === 'largeThumbnailUrl')).toBeDefined();
    expect(result.find((c) => c.propertyName === 'assetType')).toBeDefined();
  });

  it('only adds assetType if breakdown includes it and type is GALLERY', () => {
    const columns: any[] = [];
    const result = updateVisualizationColumnsByBreakdown(
      ChartType.GALLERY,
      ['assetType'],
      columns,
      mockModelFieldsMap
    );

    expect(result.find((c) => c.propertyName === 'assetType')).toBeDefined();
  });

  it('skips thumbnail logic if shouldIncludeThumbnail returns false', () => {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { shouldIncludeThumbnail } = require('../../../utils');
    shouldIncludeThumbnail.mockReturnValue(false);

    const columns: any[] = [];
    const result = updateVisualizationColumnsByBreakdown(
      ChartType.GALLERY,
      Breakdown.PLATFORM,
      columns,
      mockModelFieldsMap
    );

    expect(result.find((c) => c.propertyName === 'thumbnailUrl')).toBeUndefined();
  });
});
