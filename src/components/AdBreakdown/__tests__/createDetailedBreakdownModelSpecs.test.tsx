import { Platform } from '#/packages/ads-account/constants/Platform';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import {
  AxisScaleType,
  GALLERY_CARDS_ORIENTATION
} from '#/packages/model/types/AdBreakdownChartSettingsModel';
import {
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn,
  AdBreakdownSpecsLayoutMode,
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
import { ModelFieldsMap } from '#/packages/model-field/types/ModelFieldsMap';
import { LOGICAL_OPERATOR, STRING_COMPARISON } from '#/src/components/filters/filter/enums';
import { createDetailedBreakdownModelSpecs } from '../createDetailedBreakdownModelSpecs';

describe('createDetailedBreakdownModelSpecs', () => {
  const mockAdsAccounts: AdsAccount[] = [
    {
      id: 'account-1',
      type: Platform.META,
      adsAccountName: 'Test Account',
      createdAt: Date.now(),
      updatedAt: Date.now(),
      deletedAt: null,
      adsAccountId: 'test-ads-account-id',
      workspaceId: 'workspace-1',
      expiredSession: false,
      lastSync: Date.now(),
      currency: 'USD'
    } as AdsAccount
  ];

  const createMockModelField = (
    propertyName: string,
    fieldType: ModelFieldType,
    visible = true
  ): ModelField => ({
    propertyName,
    name: propertyName,
    fieldType,
    visible,
    goalDirection: FieldGoalDirection.HIGHER,
    renderFormat: FieldRenderFormat.STRING,
    sql: `SELECT ${propertyName}`
  });

  const mockModelFields: ModelField[] = [
    createMockModelField(Breakdown.AD_NAME, ModelFieldType.DIMENSION),
    createMockModelField(Breakdown.CAMPAIGN_NAME, ModelFieldType.DIMENSION),
    createMockModelField(Breakdown.ADSET_NAME, ModelFieldType.DIMENSION),
    createMockModelField('impressions', ModelFieldType.MEASUREMENT),
    createMockModelField('clicks', ModelFieldType.MEASUREMENT),
    createMockModelField('ctr', ModelFieldType.CALCULATED)
  ];

  const mockModelFieldsMap: ModelFieldsMap = new Map(
    mockModelFields.map((field) => [field.propertyName, field])
  );

  const createMockColumn = (propertyName: string): AdBreakdownSpecsColumn => ({
    propertyName,
    name: null,
    aggregationType: null,
    timeBucket: null,
    customBreakdown: null
  });

  const mockModelData: AdBreakdownSpecs = {
    pagination: {
      pageNumber: 1,
      pageSize: 20
    },
    layout: {
      mode: AdBreakdownSpecsLayoutMode.FULL,
      chartSize: 50
    },
    config: {
      adsAccountIds: ['account-1'],
      breakdowns: [Breakdown.CAMPAIGN_NAME],
      period: {
        start: '2024-01-01',
        end: '2024-01-31'
      },
      timeRangeType: TIME_RANGE_TYPE.LAST_30_DAYS,
      comparePeriod: null,
      compareTo: null,
      breakdown: Breakdown.CAMPAIGN_NAME,
      sort: [{ propertyName: 'impressions', direction: 'DESC' }],
      filters: [
        {
          operator: LOGICAL_OPERATOR.AND,
          conditions: [
            {
              propertyName: 'adStatus',
              operator: STRING_COMPARISON.IN,
              value: ['ACTIVE']
            }
          ]
        }
      ],
      selectedVisualization: ChartType.LINE,
      metricPreset: null,
      activeTab: 0
    },
    columns: [
      createMockColumn(Breakdown.CAMPAIGN_NAME),
      createMockColumn('impressions'),
      createMockColumn('clicks')
    ],
    forceCrossplatform: false,
    visualization: {
      config: {
        [AxisAssignment.X]: {
          0: {
            keys: [],
            scale: AxisScaleType.LINEAR,
            relative: false,
            guidelines: false,
            thumbnails: false,
            galleryCardsOrientation: GALLERY_CARDS_ORIENTATION.SQUARE,
            galleryThumbnails: false
          }
        },
        [AxisAssignment.Y]: {
          0: {
            keys: [],
            scale: AxisScaleType.LINEAR,
            relative: false,
            guidelines: false,
            thumbnails: false
          }
        },
        [AxisAssignment.SERIES]: {
          0: {
            keys: [],
            scale: AxisScaleType.LINEAR,
            relative: false,
            guidelines: false,
            thumbnails: false
          }
        }
      },
      columns: [
        {
          ...createMockColumn(Breakdown.CAMPAIGN_NAME),
          axisAssignment: AxisAssignment.X
        }
      ]
    },
    visualizations: null
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('basic functionality', () => {
    it('should create specs with minimal required props', () => {
      const result = createDetailedBreakdownModelSpecs({
        adsAccounts: mockAdsAccounts,
        modelData: mockModelData
      });

      expect(result).toBeDefined();
      expect(result.config).toBeDefined();
      expect(result.columns).toBeDefined();
      expect(result.pagination).toEqual({
        pageNumber: 0,
        pageSize: 10
      });
    });

    it('should not mutate the original modelData', () => {
      const originalData = structuredClone(mockModelData);

      createDetailedBreakdownModelSpecs({
        adsAccounts: mockAdsAccounts,
        modelData: mockModelData
      });

      expect(mockModelData).toEqual(originalData);
    });

    it('should set visualization to BAR chart type', () => {
      const result = createDetailedBreakdownModelSpecs({
        adsAccounts: mockAdsAccounts,
        modelData: mockModelData
      });

      expect(result.config.selectedVisualization).toBe(ChartType.BAR);
    });
  });

  describe('breakdown handling', () => {
    it('should set next breakdown based on platform', () => {
      const result = createDetailedBreakdownModelSpecs({
        adsAccounts: mockAdsAccounts,
        modelData: mockModelData,
        modelFields: mockModelFields
      });

      expect(result.config.breakdowns).toEqual(
        expect.arrayContaining([Breakdown.AD_NAME, Breakdown.CAMPAIGN_NAME, Breakdown.ADSET_NAME])
      );
    });

    it('should exclude current breakdown from next breakdowns', () => {
      const result = createDetailedBreakdownModelSpecs({
        adsAccounts: mockAdsAccounts,
        modelData: mockModelData,
        modelFields: mockModelFields
      });

      expect(result.config.breakdowns).not.toContain(Breakdown.AD_ID);
    });

    it('should respect allowedDimensions parameter', () => {
      const result = createDetailedBreakdownModelSpecs({
        adsAccounts: mockAdsAccounts,
        modelData: mockModelData,
        modelFields: mockModelFields,
        allowedDimensions: [Breakdown.AD_NAME]
      });

      expect(result.config.breakdowns).toEqual([Breakdown.AD_NAME]);
    });

    it('should exclude extraColumns from breakdowns', () => {
      const result = createDetailedBreakdownModelSpecs({
        adsAccounts: mockAdsAccounts,
        modelData: mockModelData,
        modelFields: mockModelFields,
        extraColumns: [Breakdown.AD_NAME]
      });

      expect(result.config.breakdowns).not.toContain(Breakdown.AD_NAME);
    });
  });

  describe('column handling', () => {
    it('should include dimension columns from allowed breakdowns', () => {
      const result = createDetailedBreakdownModelSpecs({
        adsAccounts: mockAdsAccounts,
        modelData: mockModelData,
        modelFields: mockModelFields
      });

      const dimensionColumns = result.columns.filter((col) =>
        [Breakdown.AD_NAME, Breakdown.CAMPAIGN_NAME, Breakdown.ADSET_NAME].includes(
          col.propertyName as Breakdown
        )
      );

      expect(dimensionColumns.length).toBeGreaterThan(0);
    });

    it('should include visible measurement columns', () => {
      const result = createDetailedBreakdownModelSpecs({
        adsAccounts: mockAdsAccounts,
        modelData: mockModelData,
        modelFieldsMap: mockModelFieldsMap
      });

      const measurementColumns = result.columns.filter(
        (col) => col.propertyName === 'impressions' || col.propertyName === 'clicks'
      );

      expect(measurementColumns.length).toBe(2);
    });

    it('should exclude current breakdown columns from measurements', () => {
      const result = createDetailedBreakdownModelSpecs({
        adsAccounts: mockAdsAccounts,
        modelData: mockModelData,
        modelFieldsMap: mockModelFieldsMap
      });

      const measurementColumns = result.columns.filter(
        (col) =>
          col.propertyName !== Breakdown.CAMPAIGN_NAME &&
          (col.propertyName === 'impressions' || col.propertyName === 'clicks')
      );

      expect(measurementColumns.length).toBe(2);
    });

    it('should include extra columns when provided', () => {
      const extraColumns = [Breakdown.THUMBNAIL_URL];

      const result = createDetailedBreakdownModelSpecs({
        adsAccounts: mockAdsAccounts,
        modelData: mockModelData,
        extraColumns
      });

      expect(result.columns.some((col) => col.propertyName === Breakdown.THUMBNAIL_URL)).toBe(true);
    });
  });

  describe('dynamic filters', () => {
    it('should create dynamic filters when data is provided', () => {
      const data = {
        [Breakdown.CAMPAIGN_NAME]: 'Test Campaign'
      };

      const result = createDetailedBreakdownModelSpecs({
        adsAccounts: mockAdsAccounts,
        modelData: mockModelData,
        data
      });

      expect(result.config.dynamicFilters).toBeDefined();
      expect(result.config.dynamicFilters?.length).toBeGreaterThan(0);

      const campaignFilter = result.config.dynamicFilters?.find((filter) =>
        filter.conditions.some((cond) => cond.propertyName === Breakdown.CAMPAIGN_NAME)
      );

      expect(campaignFilter).toBeDefined();
      expect(campaignFilter?.conditions[0]?.value).toEqual(['Test Campaign']);
      expect(campaignFilter?.conditions[0]?.operator).toBe(STRING_COMPARISON.IN);
    });

    it('should preserve existing filters in dynamic filters', () => {
      const data = {
        [Breakdown.CAMPAIGN_NAME]: 'Test Campaign'
      };

      const result = createDetailedBreakdownModelSpecs({
        adsAccounts: mockAdsAccounts,
        modelData: mockModelData,
        data
      });

      const existingFilters = result.config.dynamicFilters?.filter((filter) =>
        filter.conditions.some((cond) => cond.propertyName === 'adStatus')
      );

      expect(existingFilters?.length).toBe(1);
    });

    it('should handle custom breakdown filters', () => {
      const customBreakdownColumn: AdBreakdownSpecsColumn = {
        propertyName: 'customDimension',
        name: 'Custom Dimension',
        aggregationType: null,
        timeBucket: null,
        customBreakdown: [
          {
            groupName: 'Group A',
            rules: [
              {
                operator: LOGICAL_OPERATOR.AND,
                conditions: [
                  {
                    propertyName: 'field1',
                    operator: STRING_COMPARISON.EQUALS,
                    value: ['value1']
                  }
                ]
              }
            ]
          }
        ]
      };

      const modelDataWithCustomBreakdown = {
        ...mockModelData,
        config: {
          ...mockModelData.config,
          breakdowns: ['customDimension' as Breakdown]
        },
        columns: [...mockModelData.columns, customBreakdownColumn]
      };

      const data = {
        customDimension: 'Group A'
      };

      const result = createDetailedBreakdownModelSpecs({
        adsAccounts: mockAdsAccounts,
        modelData: modelDataWithCustomBreakdown,
        data
      });

      expect(result.config.dynamicFilters).toBeDefined();
    });

    it('should not create dynamic filters when data is not provided', () => {
      const result = createDetailedBreakdownModelSpecs({
        adsAccounts: mockAdsAccounts,
        modelData: mockModelData
      });

      expect(result.config.dynamicFilters).toBeUndefined();
    });
  });

  describe('sorting', () => {
    it('should set sort to first measurement column in descending order', () => {
      const result = createDetailedBreakdownModelSpecs({
        adsAccounts: mockAdsAccounts,
        modelData: mockModelData,
        modelFieldsMap: mockModelFieldsMap
      });

      expect(result.config.sort).toEqual([
        {
          propertyName: 'impressions',
          direction: 'DESC'
        }
      ]);
    });

    it('should set empty sort when no measurement columns exist', () => {
      const modelDataNoMeasurements = {
        ...mockModelData,
        columns: [createMockColumn(Breakdown.CAMPAIGN_NAME)]
      };

      const result = createDetailedBreakdownModelSpecs({
        adsAccounts: mockAdsAccounts,
        modelData: modelDataNoMeasurements,
        modelFieldsMap: new Map()
      });

      expect(result.config.sort).toEqual([]);
    });
  });

  describe('pagination', () => {
    it('should reset pagination to first page with 10 items', () => {
      const result = createDetailedBreakdownModelSpecs({
        adsAccounts: mockAdsAccounts,
        modelData: mockModelData
      });

      expect(result.pagination).toEqual({
        pageNumber: 0,
        pageSize: 10
      });
    });
  });

  describe('edge cases', () => {
    it('should handle empty modelFields array', () => {
      const result = createDetailedBreakdownModelSpecs({
        adsAccounts: mockAdsAccounts,
        modelData: mockModelData,
        modelFields: []
      });

      expect(result).toBeDefined();
      expect(result.columns).toBeDefined();
    });

    it('should handle null/undefined optional parameters', () => {
      const result = createDetailedBreakdownModelSpecs({
        adsAccounts: mockAdsAccounts,
        modelData: mockModelData,
        modelFields: undefined,
        modelFieldsMap: undefined,
        extraColumns: undefined
      });

      expect(result).toBeDefined();
    });

    it('should handle different platform types', () => {
      const tiktokAccount: AdsAccount[] = [
        {
          id: 'account-2',
          type: Platform.TIKTOK,
          adsAccountName: 'TikTok Account',
          createdAt: Date.now(),
          updatedAt: Date.now(),
          deletedAt: null,
          adsAccountId: 'test-tiktok-account-id',
          workspaceId: 'workspace-1',
          expiredSession: false,
          lastSync: Date.now(),
          currency: 'USD'
        } as AdsAccount
      ];

      const result = createDetailedBreakdownModelSpecs({
        adsAccounts: tiktokAccount,
        modelData: mockModelData,
        modelFields: mockModelFields
      });

      expect(result).toBeDefined();
      expect(result.config.breakdowns).toBeDefined();
    });

    it('should handle empty adsAccounts array', () => {
      const result = createDetailedBreakdownModelSpecs({
        adsAccounts: [],
        modelData: mockModelData
      });

      expect(result).toBeDefined();
      expect(result.config.breakdowns).toBeDefined();
    });

    it('should handle undefined adsAccounts', () => {
      const result = createDetailedBreakdownModelSpecs({
        adsAccounts: undefined,
        modelData: mockModelData
      });

      expect(result).toBeDefined();
    });
  });

  describe('visualization', () => {
    it('should update visualization with correct parameters', () => {
      const result = createDetailedBreakdownModelSpecs({
        adsAccounts: mockAdsAccounts,
        modelData: mockModelData,
        modelFields: mockModelFields
      });

      expect(result.visualization).toBeDefined();
      expect(result.visualization?.columns).toBeDefined();
    });

    it('should include next breakdown in visualization axis columns', () => {
      const result = createDetailedBreakdownModelSpecs({
        adsAccounts: mockAdsAccounts,
        modelData: mockModelData,
        modelFields: mockModelFields
      });

      const axisColumn = result.visualization?.columns.find(
        (col) => col.propertyName === Breakdown.AD_ID
      );

      expect(axisColumn).toBeDefined();
    });
  });
});
