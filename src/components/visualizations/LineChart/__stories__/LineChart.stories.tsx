import { HttpResponse, http } from 'msw';
import { mockAdBreakdownResultQueryResLine } from '#/src/utils/test-utils/mocks/mockAdBreakdownResultQueryResLine';
import { mockContentItem } from '#/src/utils/test-utils/mocks/mockContentItemQueryRes';
import { mockGetModelFieldsQueryRes } from '#/src/utils/test-utils/mocks/mockGetModelFieldsQueryRes';
import { mockWorkspaceData } from '#/src/utils/test-utils/mocks/mockWorkspaceData';
import { LineChart } from '../LineChart';

export default {
  component: LineChart,
  title: 'Visualizations/LineChart',
  parameters: {
    msw: {
      handlers: [
        http.get('/api/data/fields', () => {
          return HttpResponse.json(mockGetModelFieldsQueryRes);
        }),
        http.get('/api/content-item/:id', () => {
          return HttpResponse.json(mockContentItem);
        }),
        http.post('/api/content-item/answer/line', () => {
          return HttpResponse.json(mockAdBreakdownResultQueryResLine);
        }),
        http.get('/api/workspace/:id', () => {
          return HttpResponse.json(mockWorkspaceData);
        })
      ]
    }
  }
};

const mockData = {
  id: '23d48f26-12c8-4984-8df0-f33a9fc7d099',
  model: {
    id: '23d48f26-12c8-4984-8df0-f33a9fc7d099',
    tableConfigHash: 1629733377,
    tableConfigHashWithoutPageNumber: 593107195,
    visualizationConfigHash: 3920819141,
    reportType: 'BREAKDOWN_REPORT',
    adsAccounts: [
      {
        id: '7179c82a-1294-4b5e-bb9d-710ea8efdbfb',
        createdAt: 1711341375,
        createdBy: null,
        updatedAt: 1760484598,
        deletedAt: null,
        type: 'META',
        adsAccountId: '356222349028771',
        loginAccountId: null,
        adsAccountName: 'Superside by Superside',
        workspaceId: '3acfea4b-74dc-4a04-80ea-d26f13c6a73a',
        currency: 'USD',
        failedSync: 0,
        dailySync: true,
        triggeredDailySync: false,
        lastSync: 1760484598,
        historicSyncStartDate: null,
        historicSyncCurrentDate: null,
        historicSyncPercentage: null,
        creativeSyncTriggered: 1760484598,
        creativeSyncLastSync: 0,
        creativeSyncStartDate: [2025, 9, 12],
        expiredSession: false
      }
    ],
    modelData: {
      config: {
        breakdown: null,
        breakdowns: ['accountId'],
        selectedRows: null,
        sort: [
          {
            propertyName: 'spend',
            direction: 'DESC'
          }
        ],
        compareTo: 'PREVIOUS_PERIOD',
        timeRangeType: 'LAST_30_DAYS',
        period: null,
        adsAccountId: null,
        adsAccountIds: ['7179c82a-1294-4b5e-bb9d-710ea8efdbfb'],
        filters: [],
        convertToCurrency: null,
        metricPreset: null,
        selectedVisualization: 'LINE',
        customLast: {
          n: 3,
          unit: 'DAY'
        },
        customSince: {
          start: '2023-10-11'
        },
        comparePeriod: {
          start: '2025-08-18',
          end: '2025-09-16'
        }
      },
      columns: [
        {
          propertyName: 'spend',
          name: null,
          timeBucket: null,
          aggregationType: null,
          customBreakdown: null
        },
        {
          propertyName: 'clicks',
          name: null,
          timeBucket: null,
          aggregationType: null,
          customBreakdown: null
        },
        {
          propertyName: 'impressions',
          name: null,
          timeBucket: null,
          aggregationType: null,
          customBreakdown: null
        },
        {
          propertyName: 'countAdId',
          name: null,
          timeBucket: null,
          aggregationType: null,
          customBreakdown: null
        },
        {
          propertyName: 'roas',
          name: null,
          timeBucket: null,
          aggregationType: null,
          customBreakdown: null
        },
        {
          propertyName: 'clicksCost',
          name: null,
          timeBucket: null,
          aggregationType: null,
          customBreakdown: null
        },
        {
          propertyName: 'holdRate',
          name: null,
          timeBucket: null,
          aggregationType: null,
          customBreakdown: null
        },
        {
          propertyName: 'accountId',
          name: null,
          timeBucket: null,
          aggregationType: null,
          customBreakdown: null
        },
        {
          propertyName: 'thumbnailUrl',
          name: null,
          timeBucket: null,
          aggregationType: null,
          customBreakdown: null
        }
      ],
      layout: {
        mode: 'ALL',
        chartSize: 420
      },
      visualizations: {},
      visualization: {
        columns: [
          {
            propertyName: 'dateStart',
            name: null,
            timeBucket: 'DAILY',
            axisAssignment: 'X',
            fromTableColumns: true,
            aggregationType: null,
            customBreakdown: null
          },
          {
            propertyName: 'countAdId',
            name: null,
            timeBucket: null,
            axisAssignment: 'SERIES',
            fromTableColumns: true,
            aggregationType: null,
            customBreakdown: null
          },
          {
            propertyName: 'accountId',
            name: null,
            timeBucket: null,
            axisAssignment: 'SERIES',
            fromTableColumns: true,
            aggregationType: null,
            customBreakdown: null
          },
          {
            propertyName: 'spend',
            name: null,
            timeBucket: null,
            axisAssignment: 'Y',
            fromTableColumns: true,
            aggregationType: null,
            customBreakdown: null
          },
          {
            propertyName: 'clicks',
            name: null,
            timeBucket: null,
            axisAssignment: 'Y',
            fromTableColumns: true,
            aggregationType: null,
            customBreakdown: null
          }
        ],
        config: {
          X: {
            '0': {
              keys: ['dateStart'],
              scale: 'linear',
              relative: false,
              guidelines: true,
              thumbnails: true,
              galleryThumbnails: true,
              galleryCardsOrientation: 'square'
            }
          },
          Y: {
            '0': {
              keys: ['spend'],
              scale: 'linear',
              relative: false,
              guidelines: true,
              thumbnails: true,
              galleryThumbnails: false,
              galleryCardsOrientation: 'square'
            },
            '1': {
              keys: ['clicks'],
              scale: 'linear',
              relative: false,
              guidelines: true,
              thumbnails: true,
              galleryThumbnails: false,
              galleryCardsOrientation: 'square'
            }
          },
          SERIES: {
            '0': {
              keys: ['accountId'],
              scale: 'linear',
              relative: false,
              guidelines: true,
              thumbnails: true,
              galleryThumbnails: false,
              galleryCardsOrientation: 'square'
            },
            '1': {
              keys: ['countAdId'],
              scale: 'linear',
              relative: false,
              guidelines: true,
              thumbnails: true,
              galleryThumbnails: false,
              galleryCardsOrientation: 'square'
            }
          }
        }
      },
      pagination: {
        pageSize: 20,
        pageNumber: 0
      }
    },
    includeThumbnail: false,
    isProcessing: false,
    undoAvailable: false
  },
  data: {
    workflowId: 'full-data-sync-7179c82a-1294-4b5e-bb9d-710ea8efdbfb',
    percentage: 100,
    status: 'COMPLETED',
    completed: true,
    earliestSyncDate: null,
    result: [
      {
        spend: 382179.86,
        clicks: 94605,
        impressions: 10350469,
        countAdId: 376,
        roas: 1.54,
        clicksCost: 4.03974272,
        holdRate: null,
        accountId: '356222349028771',
        thumbnailUrl: '/_next/static/media/meta.c9487f1f.svg',
        period: {
          start: [2025, 9, 15],
          end: [2025, 10, 14]
        },
        previousPeriod: {
          spend: 274515.66,
          clicks: 44894,
          impressions: 4952705,
          countAdId: 448,
          roas: 0.77,
          clicksCost: 6.114751637,
          holdRate: null,
          accountId: '356222349028771',
          thumbnailUrl:
            'https://files.superads.ai/small-thumbnail-1508521293655639_516193778_620456810537232_7500136255526862272_n.png?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIAQ3EGQLR5UCC74DJQ%2F20251015%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20251015T151007Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEM%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJHMEUCIQCKB%2B16YNR33GVOltlPvEXm%2FfrKmqP1QVkIFEwo1yZudgIgQNpa%2FqY7jhdBzGFY95kthLsIlG5LDTw34J6UYtLJ9qIq%2BwQIeBAAGgwwNTgyNjQxNDkxMTUiDMD1SiNJwrq4eVPSgirYBCjej98KkjANy%2FsQr3%2FqRXEGO44qKpiw%2FjXkTv3h2vvgww7yNZA%2Bp76oXoKJ%2FaPWS4iqn61Ot6CdP%2B8Da7kwrt82Sjan7WK%2FDWzkJpJgqgaVguBkD2aMX62uxy9rEJc3Vf4%2Fqzi4nvCswQELH9fSbS8iYJ51Khi8POeXRP0FI8nbmj6yyvaNJCHTCgtbkXfuySDM98T5aiLhsx1jqpUY1wfgtHqL2q2Gm5QYvk03FDJcIhk1oUQxOUz8kito8tqFyEdztRDvgk1akIvvviKuqCHRqEFPw0J9cz8vYtBxWvVLejQ5MF8%2F792iIzko%2FLxBkulsSDJ4qQzoGutgqh%2BQnzRXNni1y%2Fq24cIdCozwbeOmrTL75GuZZNZL0rti2QugJmdSIoGldEjVtukd3exrOiGGtKKs1YXA1HTzDbt%2Bvdk1HzKjCMuinVNJcyyzhDrIL9TYutifWgO7bab91%2FZIJXeMIIlESHlgiw3zR%2FbF7W6wneKTgC5YJuRHaXa2DaVMokAQSGvLaPweFnsUQ33R2KnBdDd1De6i%2F8UBEgw911eSwT6XhU3ZOhR8vqfSmD3i87j7J6dJ8cn8EoWW1RFdVDNcefwF5GN9RCxhtHI17kkpr56LY%2FSlPZHG4Dx49OqgXJltGAQAQ2D1GQrz94mWHiS6M0%2FE%2FMPWxvPCSt7iMJ1YmVfNwN61peyOXtWoh%2B%2BilijShMHkMzcYyzMHzL4428mU6bsfY7xSiIRjSGrKhJOFVvIuuoX9F0anj1ov1pTpens29Dpi%2BIMsnecdYL9%2BayIBnf0Fbr9P0jDM8r7HBjqaATpf%2BVMP4A1fB4F6d7ImSToDL8c%2B3B5Frn6WXUIDuYWCQD4wuBLZdNLcOiSow6qUihZKeU%2F9GwHlga%2BArfTvHjyBBqPj73gwUxp5SxgoqiIPNMFAJCmZWqWzV8X0W7hNWJiUVdzeeekUbAvQKURR4BpuoKavQmhB9zPSgQYMHZaXL%2FFpGuuISUJpSOizS3T3RN%2FaJzCTf7%2F1OUs%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=b5dd4d76b446ae9c90eac6623568f59d9a82a410e92919d4ed1528ec21f2fb72',
          period: {
            start: [2025, 8, 18],
            end: [2025, 9, 16]
          }
        }
      }
    ]
  },
  width: 1314,
  height: 420,
  isDataEmpty: false,
  isDataError: false,
  isDataLoading: false,
  selectedColumns: ['spend', 'clicks'],
  layoutMode: 'ALL',
  isStatic: false,
  isWidget: false,
  chartViewportRef: { current: null },
  focusedAxes: {
    focusedAxisSource: null,
    focusedAxisKeys: {},
    focusedXAxisKey: null,
    focusedYAxisKey: null,
    focusedSeriesAxisKey: null
  },
  reportType: 'BREAKDOWN_REPORT'
};

export const Default = {
  args: mockData
};
