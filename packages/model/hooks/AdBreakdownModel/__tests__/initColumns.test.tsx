import { MetricPreset, MetricPresetType } from '#/packages/metrics-presets/types';
import { AxisConfig } from '#/packages/model/types/AdBreakdownChartSettingsModel';
import {
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn,
  AxisAssignment
} from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { TIME_RANGE_TYPE } from '#/packages/model/types/TimeRangeType';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import {
  FieldGoalDirection,
  FieldRenderFormat,
  ModelField,
  ModelFieldType
} from '#/packages/model-field/types/ModelField';
import { initColumns } from '../columns/initColumns';
import { createBaseColumn } from '../utils/columns';

describe('initColumns', () => {
  const column = (propertyName: string) => createBaseColumn(propertyName) as AdBreakdownSpecsColumn;
  const createModelField = (propertyName: string, fieldType: ModelFieldType): ModelField => ({
    propertyName,
    name: propertyName,
    fieldType,
    goalDirection: FieldGoalDirection.HIGHER,
    sql: '',
    visible: true,
    renderFormat: FieldRenderFormat.STRING
  });
  const createModelFieldsMap = (fields: [string, ModelFieldType][]) =>
    new Map(
      fields.map(([propertyName, fieldType]) => [
        propertyName,
        createModelField(propertyName, fieldType)
      ])
    );
  const createConfig = (overrides?: Partial<AdBreakdownSpecs['config']>) => ({
    breakdowns: [],
    period: null,
    timeRangeType: TIME_RANGE_TYPE.LAST_30_DAYS,
    comparePeriod: null,
    compareTo: null,
    breakdown: null,
    sort: [],
    filters: [],
    selectedVisualization: ChartType.TABLE,
    metricPreset: null,
    metricPresetMetrics: [],
    activeTab: 0,
    ...overrides
  });
  const createPreset = (metrics: string[]): MetricPreset => ({
    id: 'preset-id',
    workspaceId: 'workspace-id',
    metrics,
    name: 'Default',
    visible: true,
    category: MetricPresetType.DEFAULT,
    adsAccountId: 'ads-account-id'
  });

  it('applies default preset metrics when none are set', () => {
    const specs: Partial<AdBreakdownSpecs> = {
      config: createConfig({
        breakdowns: [],
        metricPreset: null,
        metricPresetMetrics: [],
        selectedVisualization: ChartType.TABLE
      })
    };
    const defaultPreset = createPreset(['metricA', 'metricB']);
    const modelFieldsMap = createModelFieldsMap([
      ['metricA', ModelFieldType.MEASUREMENT],
      ['metricB', ModelFieldType.MEASUREMENT]
    ]);

    initColumns(specs, { modelFieldsMap, defaultPreset });

    const propertyNames = specs.columns?.map((item) => item.propertyName);
    expect(specs.config?.metricPreset).toBe(defaultPreset.id);
    expect(specs.config?.metricPresetMetrics).toEqual(defaultPreset.metrics);
    expect(propertyNames).toEqual(['countAdId', 'metricA', 'metricB']);
  });

  it('drops dimension columns that are not part of breakdowns', () => {
    const specs: Partial<AdBreakdownSpecs> = {
      config: createConfig({
        breakdowns: [Breakdown.PLATFORM],
        selectedVisualization: ChartType.TABLE
      }),
      columns: [column('spend'), column('adName'), column('platform')]
    };
    const modelFieldsMap = createModelFieldsMap([
      ['spend', ModelFieldType.MEASUREMENT],
      ['adName', ModelFieldType.DIMENSION],
      ['platform', ModelFieldType.DIMENSION],
      ['countAdId', ModelFieldType.MEASUREMENT]
    ]);

    initColumns(specs, { modelFieldsMap });

    const propertyNames = specs.columns?.map((item) => item.propertyName);
    expect(propertyNames).toEqual(expect.arrayContaining(['spend', 'platform', 'countAdId']));
    expect(propertyNames).not.toContain('adName');
  });

  it('adds assetType when creative related breakdown is used', () => {
    const specs: Partial<AdBreakdownSpecs> = {
      config: createConfig({
        breakdowns: [Breakdown.CREATIVE],
        selectedVisualization: ChartType.TABLE
      }),
      columns: [column('spend')]
    };
    const modelFieldsMap = createModelFieldsMap([['spend', ModelFieldType.MEASUREMENT]]);

    initColumns(specs, { modelFieldsMap });

    expect(specs.columns?.map((item) => item.propertyName)).toEqual(
      expect.arrayContaining([
        'spend',
        'countAdId',
        Breakdown.CREATIVE,
        'thumbnailUrl',
        'assetType'
      ])
    );
  });

  it('appends Y axis visualization columns for selected visualization', () => {
    const specs: Partial<AdBreakdownSpecs> = {
      config: createConfig({
        breakdowns: [],
        selectedVisualization: ChartType.BAR
      }),
      visualization: {
        config: {} as AxisConfig,
        columns: [
          {
            propertyName: 'roas',
            axisAssignment: AxisAssignment.Y
          },
          {
            propertyName: 'adName',
            axisAssignment: AxisAssignment.X
          }
        ] as AdBreakdownSpecsColumn[]
      }
    };

    initColumns(specs);

    expect(specs.columns?.map((item) => item.propertyName)).toEqual(
      expect.arrayContaining(['spend', 'clicks', 'impressions', 'countAdId', 'roas'])
    );
  });
});
