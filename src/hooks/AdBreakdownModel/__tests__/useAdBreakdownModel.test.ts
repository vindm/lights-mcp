import { useAdBreakdownModel } from '/Users/aminroslan/Projects/Superside/superads-front/src/hooks/AdBreakdownModel/useAdBreakdownModel';
import { useModel } from '/Users/aminroslan/Projects/Superside/superads-front/src/hooks/AdBreakdownModel/useModel';
import { mock } from '#/src/utils/test-utils/mocks/mockFactory';
import { renderHook } from '#/src/utils/test-utils/renderHook';

jest.mock('../useModel');

describe('useAdBreakdownModel', () => {
  const mockUseModel = useModel as jest.Mock;

  const id = mock.contentItem().id;
  const specs = mock.adBreakdownSpecs();
  const updateFunction = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('returns data from useModel and calls updateFunction', () => {
    mockUseModel.mockReturnValue(mockedModelResult);

    const expectedResult = mockedModelResult;
    const data = renderHook(() => useAdBreakdownModel(id, specs, updateFunction));

    expect(data.result.current).toEqual(expectedResult);
    expect(updateFunction).toHaveBeenCalled();
  });
});

const mockedModelResult = {
  id: 'e057108b-52c2-44c5-82c9-0159942878e8',
  tableConfigHash: 273656299,
  tableConfigHashWithoutPageNumber: 493890405,
  visualizationConfigHash: 2989802281,
  visualizationConfigHashWithoutSelectedRows: 3744810560,
  adsAccount: {
    id: '76f447be-fa93-499e-adfe-7d7760fe708a',
    createdAt: 1699343601,
    updatedAt: 1723394434,
    deletedAt: null,
    type: 'META',
    adsAccountId: '356222349028771',
    lastSync: 1723394434,
    adsAccountName: 'Superside by Superside',
    workspaceId: 'a095f8d4-d4a7-425a-9c74-70577e6adac3',
    currency: 'USD',
    failedSync: 0,
    expiredSession: false
  },
  modelData: {
    config: {
      sort: [
        {
          propertyName: 'spend',
          direction: 'DESC'
        }
      ],
      timeRangeType: 'LAST_30_DAYS',
      period: null,
      breakdown: 'adName',
      adsAccountId: '76f447be-fa93-499e-adfe-7d7760fe708a',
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
      selectedVisualization: 'BAR',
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
    visualizations: {},
    visualization: {
      columns: [
        {
          propertyName: 'spend',
          name: null,
          timeBucket: null,
          axisAssignment: 'Y',
          fromTableColumns: true,
          aggregationType: null
        },
        {
          propertyName: 'clicks',
          name: null,
          timeBucket: null,
          axisAssignment: 'Y',
          fromTableColumns: true,
          aggregationType: null
        },
        {
          propertyName: 'reach',
          name: null,
          timeBucket: null,
          axisAssignment: 'Y',
          fromTableColumns: true,
          aggregationType: null
        },
        {
          propertyName: 'countAdId',
          name: null,
          timeBucket: null,
          axisAssignment: 'SERIES',
          fromTableColumns: true,
          aggregationType: null
        },
        {
          propertyName: 'adName',
          name: null,
          timeBucket: null,
          axisAssignment: 'X',
          fromTableColumns: true,
          aggregationType: null
        },
        {
          propertyName: 'thumbnailUrl',
          name: null,
          timeBucket: null,
          axisAssignment: 'SERIES',
          fromTableColumns: true,
          aggregationType: null
        }
      ],
      config: {
        Y: {
          '0': {
            keys: ['spend'],
            scale: 'linear',
            relative: false,
            guidelines: true,
            thumbnails: true
          },
          '1': {
            keys: ['clicks', 'reach'],
            scale: 'linear',
            relative: false,
            guidelines: true,
            thumbnails: true
          }
        },
        X: {
          '0': {
            keys: ['adName'],
            scale: 'linear',
            relative: false,
            guidelines: true,
            thumbnails: true
          }
        },
        SERIES: {
          '0': {
            keys: ['thumbnailUrl'],
            scale: 'linear',
            relative: false,
            guidelines: false,
            thumbnails: true
          },
          '1': {
            keys: ['countAdId'],
            scale: 'linear',
            relative: false,
            guidelines: true,
            thumbnails: true
          }
        }
      }
    },
    pagination: {
      pageSize: 20,
      pageNumber: 0
    }
  },
  includeThumbnail: true
};
