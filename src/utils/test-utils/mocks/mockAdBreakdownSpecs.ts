import { AxisScaleType } from '#/packages/model/types/AdBreakdownChartSettingsModel';
import {
  AdBreakdownSpecs,
  AdBreakdownSpecsLayoutMode,
  AxisAssignment
} from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { TIME_RANGE_TYPE } from '#/packages/model/types/TimeRangeType';
import { Breakdown } from '#/packages/model-field/types/Breakdown';

export const mockAdBreakdownSpecs: AdBreakdownSpecs = {
  config: {
    sort: [
      {
        propertyName: 'spend',
        direction: 'DESC'
      }
    ],
    timeRangeType: TIME_RANGE_TYPE.LAST_30_DAYS,
    period: null,
    breakdowns: [Breakdown.AD_NAME],
    adsAccountIds: ['76f447be-fa93-499e-adfe-7d7760fe708a'],
    filters: [
      {
        operator: 'AND',
        conditions: [
          {
            propertyName: 'campaignName',
            operator: 'NOT_EQUALS',
            value: 'sdasdasdasd'
          }
        ]
      }
    ],
    selectedVisualization: ChartType.BAR,
    selectedRows: [
      'AIEnhanced_AIC',
      'AIEnhanced_Video_BoFu_Animation_Pitch_AIC_V4',
      'Review',
      'Arm_Video_BoFu_Commercial_Pitch_AIC_V2',
      'YouReDoingItWrong_Video_BoFu_Animation_Pitch_AIC_V3',
      'UnderTheHood_Video_BoFu_Commercial_Pitch_AIC_NA',
      'Dating_GameShow',
      'MadeForXMarble_Static_BoFu_Illustration_Serious_AIC_WMarketingVisionaries',
      'SwipeUp_Video_BoFu_Animation_Serious_AIC_LogoPeople',
      'MadeForXMarble_Static_BoFu_Illustration_Serious_AIC_FCreativeLeaders',
      'SpeakersDate',
      'NewAds_Free',
      'UGC_Kyle',
      'Static',
      'DonutBribery_Video_BoFu_Video_Comedy_AddCapacity_AICVersion',
      'SelfieStatue_AIC',
      'AnimalPlanet_Video_BoFu_Commercial_Comedy_Efficiency_NA',
      'MartyEnhancedHimself_Video_BoFu_Video_Comedy_AIC_NA',
      'Static_V6_Testimonial',
      'CreativeBottleneckBlues_SongPreview'
    ]
  },
  columns: [
    {
      propertyName: 'spend',
      name: null,
      timeBucket: null,
      aggregationType: null
    },
    {
      propertyName: 'clicks',
      name: null,
      timeBucket: null,
      aggregationType: null
    },
    {
      propertyName: 'reach',
      name: null,
      timeBucket: null,
      aggregationType: null
    },
    {
      propertyName: 'countAdId',
      name: null,
      timeBucket: null,
      aggregationType: null
    },
    {
      propertyName: 'adName',
      name: null,
      timeBucket: null,
      aggregationType: null
    },
    {
      propertyName: 'thumbnailUrl',
      name: null,
      timeBucket: null,
      aggregationType: null
    }
  ],
  visualizations: {
    common: {
      config: {
        X: {
          '0': {
            keys: ['adName'],
            scale: AxisScaleType.LINEAR,
            relative: false,
            guidelines: true,
            thumbnails: true
          }
        },
        Y: {
          '0': {
            keys: ['spend'],
            scale: AxisScaleType.LINEAR,
            relative: false,
            guidelines: true,
            thumbnails: true
          },
          '1': {
            keys: ['clicks', 'reach'],
            scale: AxisScaleType.LINEAR,
            relative: false,
            guidelines: true,
            thumbnails: true
          }
        },
        SERIES: {
          '0': {
            keys: ['thumbnailUrl'],
            scale: AxisScaleType.LINEAR,
            relative: false,
            guidelines: false,
            thumbnails: true
          },
          '1': {
            keys: ['countAdId'],
            scale: AxisScaleType.LINEAR,
            relative: false,
            guidelines: true,
            thumbnails: true
          }
        }
      },
      columns: [
        {
          propertyName: 'spend',
          name: null,
          timeBucket: null,
          axisAssignment: AxisAssignment.Y,
          fromTableColumns: true,
          aggregationType: null
        },
        {
          propertyName: 'clicks',
          name: null,
          timeBucket: null,
          axisAssignment: AxisAssignment.Y,
          fromTableColumns: true,
          aggregationType: null
        },
        {
          propertyName: 'reach',
          name: null,
          timeBucket: null,
          axisAssignment: AxisAssignment.Y,
          fromTableColumns: true,
          aggregationType: null
        },
        {
          propertyName: 'countAdId',
          name: null,
          timeBucket: null,
          axisAssignment: AxisAssignment.SERIES,
          fromTableColumns: true,
          aggregationType: null
        },
        {
          propertyName: 'adName',
          name: null,
          timeBucket: null,
          axisAssignment: AxisAssignment.X,
          fromTableColumns: true,
          aggregationType: null
        },
        {
          propertyName: 'thumbnailUrl',
          name: null,
          timeBucket: null,
          axisAssignment: AxisAssignment.SERIES,
          fromTableColumns: true,
          aggregationType: null
        }
      ]
    }
  }
};

export const mockInitiatedAdBreakdownSpecs: AdBreakdownSpecs = {
  config: {
    sort: [
      {
        propertyName: 'spend',
        direction: 'DESC'
      }
    ],
    timeRangeType: TIME_RANGE_TYPE.LAST_30_DAYS,
    period: null,
    breakdown: Breakdown.AD_NAME,
    breakdowns: [Breakdown.AD_NAME],
    adsAccountIds: ['76f447be-fa93-499e-adfe-7d7760fe708a'],
    filters: [
      {
        operator: 'AND',
        conditions: [
          {
            propertyName: 'campaignName',
            operator: 'NOT_EQUALS',
            value: 'sdasdasdasd'
          }
        ]
      }
    ],
    selectedVisualization: ChartType.BAR,
    selectedRows: [
      'AIEnhanced_AIC',
      'AIEnhanced_Video_BoFu_Animation_Pitch_AIC_V4',
      'Review',
      'Arm_Video_BoFu_Commercial_Pitch_AIC_V2',
      'YouReDoingItWrong_Video_BoFu_Animation_Pitch_AIC_V3',
      'UnderTheHood_Video_BoFu_Commercial_Pitch_AIC_NA',
      'Dating_GameShow',
      'MadeForXMarble_Static_BoFu_Illustration_Serious_AIC_WMarketingVisionaries',
      'SwipeUp_Video_BoFu_Animation_Serious_AIC_LogoPeople',
      'MadeForXMarble_Static_BoFu_Illustration_Serious_AIC_FCreativeLeaders',
      'SpeakersDate',
      'NewAds_Free',
      'UGC_Kyle',
      'Static',
      'DonutBribery_Video_BoFu_Video_Comedy_AddCapacity_AICVersion',
      'MartyEnhancedHimself_Video_BoFu_Video_Comedy_AIC_NA',
      'Static_V6_Testimonial',
      'CreativeBottleneckBlues_SongPreview'
    ]
  },
  columns: [
    {
      propertyName: 'spend',
      name: null,
      timeBucket: null,
      aggregationType: null
    },
    {
      propertyName: 'clicks',
      name: null,
      timeBucket: null,
      aggregationType: null
    },
    {
      propertyName: 'reach',
      name: null,
      timeBucket: null,
      aggregationType: null
    },
    {
      propertyName: 'countAdId',
      name: null,
      timeBucket: null,
      aggregationType: null
    },
    {
      propertyName: 'adName',
      name: null,
      timeBucket: null,
      aggregationType: null
    },
    {
      propertyName: 'thumbnailUrl',
      name: null,
      timeBucket: null,
      aggregationType: null
    }
  ],
  visualizations: {},
  visualization: {
    config: {
      X: {
        '0': {
          keys: ['adName'],
          scale: AxisScaleType.LINEAR,
          relative: false,
          guidelines: true,
          thumbnails: true
        }
      },
      Y: {
        '0': {
          keys: ['spend'],
          scale: AxisScaleType.LINEAR,
          relative: false,
          guidelines: true,
          thumbnails: true
        },
        '1': {
          keys: ['clicks', 'reach'],
          scale: AxisScaleType.LINEAR,
          relative: false,
          guidelines: true,
          thumbnails: true
        }
      },
      SERIES: {
        '0': {
          keys: ['thumbnailUrl'],
          scale: AxisScaleType.LINEAR,
          relative: false,
          guidelines: false,
          thumbnails: true
        },
        '1': {
          keys: ['countAdId'],
          scale: AxisScaleType.LINEAR,
          relative: false,
          guidelines: true,
          thumbnails: true
        }
      }
    },
    columns: [
      {
        propertyName: 'spend',
        name: null,
        timeBucket: null,
        axisAssignment: AxisAssignment.Y,
        fromTableColumns: true,
        aggregationType: null
      },
      {
        propertyName: 'clicks',
        name: null,
        timeBucket: null,
        axisAssignment: AxisAssignment.Y,
        fromTableColumns: true,
        aggregationType: null
      },
      {
        propertyName: 'reach',
        name: null,
        timeBucket: null,
        axisAssignment: AxisAssignment.Y,
        fromTableColumns: true,
        aggregationType: null
      },
      {
        propertyName: 'countAdId',
        name: null,
        timeBucket: null,
        axisAssignment: AxisAssignment.SERIES,
        fromTableColumns: true,
        aggregationType: null
      },
      {
        propertyName: 'adName',
        name: null,
        timeBucket: null,
        axisAssignment: AxisAssignment.X,
        fromTableColumns: true,
        aggregationType: null
      },
      {
        propertyName: 'thumbnailUrl',
        name: null,
        timeBucket: null,
        axisAssignment: AxisAssignment.SERIES,
        fromTableColumns: true,
        aggregationType: null
      }
    ]
  },
  layout: {
    mode: AdBreakdownSpecsLayoutMode.FULL,
    chartSize: 420
  },
  pagination: {
    pageSize: 20,
    pageNumber: 0
  }
};
