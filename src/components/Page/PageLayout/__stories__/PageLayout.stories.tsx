import type { Meta, StoryObj } from '@storybook/react';
import { HttpResponse, http } from 'msw';
import { useEffect } from 'react';
import { Workspace } from '#/packages/workspace/types/Workspace';
import { SidebarMenu } from '#/src/app/(dashboard)/SidebarMenu';
import { useWorkspace } from '#/src/context/session/hooks/useWorkspace';
import PageLayout from '../PageLayout';

const meta: Meta<typeof PageLayout> = {
  title: 'Components/PageLayout',
  component: PageLayout,
  parameters: {
    layout: 'fullscreen',
    msw: {
      handlers: [
        http.get('/api/user/me', () => {
          return HttpResponse.json({
            user: {
              id: '123',
              createdAt: 1722307485.0,
              updatedAt: 1731654870.0,
              deletedAt: null,
              email: 'dima.the.man@superside.com',
              firstName: 'Dima',
              lastName: 'The Man',
              profilePictureUrl: null,
              lastLogin: 1731654871.0
            },
            isNewUser: false
          });
        }),
        http.get('/api/workspace', () => {
          return HttpResponse.json([
            {
              id: 'a095f8d4-d4a7-425a-9c74-70577e6adac3',
              createdAt: 1699343600.0,
              updatedAt: 1722414584.0,
              deletedAt: null,
              name: 'Superside',
              website: 'www.superside.com',
              logo: 'https://asset.brandfetch.io/id29Z6kt6i/id11Gislxw.jpeg',
              airbyteWorkspaceId: 'f47f1ccd-f47c-4167-84ff-eed81b2f371b',
              adsAccount: [],
              industryType: null,
              timezone: 'Asia/Kuala_Lumpur'
            },
            {
              id: '892aeaf9-c13d-441a-b304-518308261060',
              createdAt: 1722307500.0,
              updatedAt: 1725383363.0,
              deletedAt: null,
              name: 'Storybook',
              website: 'storybook.dev',
              logo: null,
              airbyteWorkspaceId: null,
              adsAccount: [],
              industryType: 'PROFESSIONAL_SERVICES',
              timezone: 'Asia/Kuala_Lumpur'
            }
          ]);
        }),
        http.get('/api/workspace/892aeaf9-c13d-441a-b304-518308261060', () => {
          return HttpResponse.json({
            id: 'a095f8d4-d4a7-425a-9c74-70577e6adac3',
            createdAt: 1699343600.0,
            updatedAt: 1722414584.0,
            deletedAt: null,
            name: 'Superside',
            website: 'www.superside.com',
            logo: 'https://asset.brandfetch.io/id29Z6kt6i/id11Gislxw.jpeg',
            airbyteWorkspaceId: 'f47f1ccd-f47c-4167-84ff-eed81b2f371b',
            adsAccount: [
              {
                id: '76f447be-fa93-499e-adfe-7d7760fe708a',
                createdAt: 1699343601.0,
                createdBy: null,
                updatedAt: 1731662869.0,
                deletedAt: null,
                type: 'META',
                adsAccountId: '356222349028771',
                lastSync: 1731662869.0,
                adsAccountName: 'Superside by Superside',
                workspaceId: 'a095f8d4-d4a7-425a-9c74-70577e6adac3',
                currency: 'USD',
                failedSync: 0,
                dailySync: true,
                expiredSession: false
              },
              {
                id: 'af083aa9-9fb5-4f74-bc62-68968da65264',
                createdAt: 1729545365.0,
                createdBy: null,
                updatedAt: 1731600336.0,
                deletedAt: null,
                type: 'LINKEDIN_ADS',
                adsAccountId: '506563902',
                lastSync: 1731600336.0,
                adsAccountName: 'Superside.com',
                workspaceId: 'a095f8d4-d4a7-425a-9c74-70577e6adac3',
                currency: 'USD',
                failedSync: 0,
                dailySync: true,
                expiredSession: false
              },
              {
                id: '29228597-ecc5-427c-8efd-bd9ad5296681',
                createdAt: 1729545487.0,
                createdBy: null,
                updatedAt: 1731600052.0,
                deletedAt: null,
                type: 'TIKTOK_ADS',
                adsAccountId: '7067564255574376450',
                lastSync: 1731600052.0,
                adsAccountName: 'Superside.com',
                workspaceId: 'a095f8d4-d4a7-425a-9c74-70577e6adac3',
                currency: 'USD',
                failedSync: 0,
                dailySync: true,
                expiredSession: false
              }
            ],
            industryType: null,
            timezone: 'Asia/Kuala_Lumpur'
          });
        }),
        http.get('/api/content-item', () => {
          return HttpResponse.json([
            {
              id: '7b8551ea-3fa0-4d1e-a1a1-c88d2530b8cc',
              createdAt: 1699343602,
              updatedAt: 1731652199,
              deletedAt: null,
              children: [
                '5062c9f0-f3b5-4e99-b937-f79926865dae',
                'f9a35d88-4b74-4cfc-97de-6ca92bdd72cb',
                '4c4852ab-62cb-474f-b305-da638e46862c',
                '5f06a234-6a61-4051-b1a8-9a5bfde54242',
                '572fe8ee-0988-4b12-ac6a-b82b12ecd6c1',
                '986c0bcd-b124-409c-bfda-3cf8015c8073',
                '40fb1559-481d-4f45-8f5f-7583b44ca303',
                '30fb70eb-4a1b-45d7-aa51-b0a297a9df4e',
                '9b830527-acfd-466b-b777-f8ad7767e38b',
                '25e43aa3-4b74-4b22-85ae-7eea7772adc7',
                '25290a5b-e0e1-48e1-888b-6bb629b094c2',
                '673c9e5a-6554-434b-9121-1a802a5c8d92',
                'b742b9d3-045d-4509-9377-a448147853d6',
                '1de0ca68-22e5-4428-840f-765c4140978b',
                'e72086b5-8e3e-4364-afff-b832a6957405',
                '6eadbf8b-8e7e-47ad-a91a-d7e80409c364',
                '677a0602-8205-4120-a6d5-e0d86d9c5ed8',
                'f3bf115e-2695-4fbe-b898-8ee19d42cf75',
                'a02f445a-b57a-427b-8992-5f3d0b6b3fe1',
                '1861abcd-cfdc-4652-93b7-fdea0fdd4844',
                '10673be7-a66f-4d1e-803f-56bb73b413af',
                '181c2550-daaa-47e9-b35d-9ba031a15c50',
                '3fec7fb5-7799-4a27-a1d9-291236866c9d',
                '6885a828-5fc1-4228-ae70-80196b618b7f',
                'c4ae7403-e649-402d-9a50-5fdfba82dc83',
                '7358efcb-83f0-4685-8f39-7695980f1ec6',
                'e7b73c05-df26-4f18-b745-b25228b4f8b5',
                '336e3c88-9cb3-430f-a04d-62f502a2efa5',
                'b94ad059-a728-4884-a33b-915f8ed151f0',
                '41e7d388-2ce1-4a52-8efb-161dde4d04f2',
                'd3d31051-46e5-4f8f-8839-9110c76ff92c',
                '79b6087c-ddd3-4fd7-912a-92fbcb27eaac',
                '19fb49d6-8740-4cac-8c1b-2a78497f3ed9',
                'ea9b3fd9-4eeb-45d9-b6e4-0c3203685eae',
                '5072d9f0-77b4-40eb-831a-c7d3285ef3d6',
                '85921434-0850-4d37-9dfa-1cdcf8de99bc',
                '9891ed9c-569b-4c8d-8eec-e624198ed668',
                '9b4d99bb-1552-4bdc-9572-ea8e12262362',
                '5f4317fa-a294-4a35-9229-ba166f52b1d7',
                'e0a51289-c049-44fa-8b47-64abb8a430f6',
                '9c2ff5b2-1a0a-4486-abea-8163c16064ca',
                '67059e48-8079-46dd-aa3f-0a5632c957a2',
                '26dfd7ed-ce36-43ef-811e-35a40c12f933',
                'd1d7be6b-0c57-469f-bc67-c82a1b739509',
                'ffdde1a8-f8b5-46df-8c04-58b028d04dff',
                '629d56da-ef03-497f-add3-1aa8f516f58d',
                '5547e451-0e9c-4006-8475-39e1bc8927f1',
                '40612dc2-c4f6-4991-b4f7-795a0806dab2',
                '9a08a3ed-5c27-42ac-8b24-02406825f869',
                'df80c785-3442-4543-bc0e-5695b07d47cf',
                'eda82085-025e-4d08-b4e9-22e2e3650cb8',
                '6472a510-0ec8-4764-b472-79d07645a452',
                '545c8f4e-a0b9-4ac6-a3b5-d98c5c84700a',
                'ab988e5a-160e-4002-a8ab-6a158199cf9b',
                'fae3a33f-4dce-4af7-bae2-59dc7e6ab3fa',
                '62b85c74-560c-4bd4-9ed0-46fb156e44f5'
              ],
              workspaceId: 'a095f8d4-d4a7-425a-9c74-70577e6adac3',
              description: '',
              type: 'ROOT',
              specs: null,
              name: '',
              publicKey: null,
              parentId: null,
              published: false,
              isRoot: true,
              isFolder: false
            },
            {
              id: 'f9a35d88-4b74-4cfc-97de-6ca92bdd72cb',
              createdAt: 1700075464,
              updatedAt: 1731569408,
              deletedAt: null,
              children: [],
              workspaceId: 'a095f8d4-d4a7-425a-9c74-70577e6adac3',
              description: '',
              type: 'BREAKDOWN_REPORT',
              specs: {
                config: {
                  sort: [
                    {
                      propertyName: 'reach',
                      direction: 'DESC'
                    }
                  ],
                  timeRangeType: 'LAST_14_DAYS',
                  period: null,
                  breakdown: 'customGeo',
                  breakdowns: ['customGeo'],
                  adsAccountId: null,
                  adsAccountIds: ['76f447be-fa93-499e-adfe-7d7760fe708a'],
                  filters: [
                    {
                      operator: 'AND',
                      conditions: [
                        {
                          propertyName: 'adName',
                          operator: 'CONTAINS',
                          value: 'CaliTech'
                        }
                      ]
                    },
                    {
                      operator: 'AND',
                      conditions: [
                        {
                          propertyName: 'adName',
                          operator: 'NOT_CONTAINS',
                          value: 'animated'
                        }
                      ]
                    },
                    {
                      operator: 'AND',
                      conditions: [
                        {
                          propertyName: 'adName',
                          operator: 'NOT_CONTAINS',
                          value: 'superads'
                        }
                      ]
                    }
                  ],
                  selectedVisualization: 'BAR',
                  selectedRows: ['Main Countries', 'New Markets']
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
                    propertyName: 'impressions',
                    name: null,
                    timeBucket: null,
                    aggregationType: null
                  },
                  {
                    propertyName: 'purchases',
                    name: null,
                    timeBucket: null,
                    aggregationType: null
                  },
                  {
                    propertyName: 'customGeo',
                    name: null,
                    timeBucket: null,
                    aggregationType: null
                  },
                  {
                    propertyName: 'holdPlay',
                    name: null,
                    timeBucket: null,
                    aggregationType: null
                  },
                  {
                    propertyName: 'ctr',
                    name: null,
                    timeBucket: null,
                    aggregationType: null
                  },
                  {
                    propertyName: 'cpm',
                    name: null,
                    timeBucket: null,
                    aggregationType: null
                  },
                  {
                    propertyName: 'outboundClicksCP',
                    name: null,
                    timeBucket: null,
                    aggregationType: null
                  },
                  {
                    propertyName: 'outboundClicksCTR',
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
                          keys: ['customGeo'],
                          scale: 'linear',
                          relative: false,
                          guidelines: true,
                          thumbnails: true
                        }
                      },
                      Y: {
                        '0': {
                          keys: ['spend', 'cpm', 'outboundClicksCP'],
                          scale: 'linear',
                          relative: false,
                          guidelines: true,
                          thumbnails: true
                        },
                        '1': {
                          keys: ['clicks', 'impressions', 'purchases', 'reach'],
                          scale: 'linear',
                          relative: false,
                          guidelines: true,
                          thumbnails: true
                        },
                        '2': {
                          keys: ['holdPlay', 'ctr', 'outboundClicksCTR'],
                          scale: 'linear',
                          relative: false,
                          guidelines: true,
                          thumbnails: true
                        }
                      },
                      SERIES: {
                        '0': {
                          keys: [],
                          scale: 'linear',
                          relative: false,
                          guidelines: true,
                          thumbnails: true
                        }
                      }
                    },
                    columns: [
                      {
                        propertyName: 'countAdId',
                        name: null,
                        timeBucket: null,
                        axisAssignment: 'SERIES',
                        fromTableColumns: true,
                        aggregationType: null
                      },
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
                        propertyName: 'impressions',
                        name: null,
                        timeBucket: null,
                        axisAssignment: 'Y',
                        fromTableColumns: true,
                        aggregationType: null
                      },
                      {
                        propertyName: 'purchases',
                        name: null,
                        timeBucket: null,
                        axisAssignment: 'Y',
                        fromTableColumns: true,
                        aggregationType: null
                      },
                      {
                        propertyName: 'holdPlay',
                        name: null,
                        timeBucket: null,
                        axisAssignment: 'Y',
                        fromTableColumns: true,
                        aggregationType: null
                      },
                      {
                        propertyName: 'ctr',
                        name: null,
                        timeBucket: null,
                        axisAssignment: 'Y',
                        fromTableColumns: true,
                        aggregationType: null
                      },
                      {
                        propertyName: 'cpm',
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
                        propertyName: 'outboundClicksCP',
                        name: null,
                        timeBucket: null,
                        axisAssignment: 'Y',
                        fromTableColumns: true,
                        aggregationType: null
                      },
                      {
                        propertyName: 'outboundClicksCTR',
                        name: null,
                        timeBucket: null,
                        axisAssignment: 'Y',
                        fromTableColumns: true,
                        aggregationType: null
                      },
                      {
                        propertyName: 'customGeo',
                        name: null,
                        timeBucket: null,
                        axisAssignment: 'X',
                        fromTableColumns: true,
                        aggregationType: null
                      }
                    ]
                  }
                }
              },
              name: 'Video test',
              publicKey: 'video-test-f9a35d88-4b74-4cfc-97de-6ca92bdd72cb',
              parentId: null,
              published: true,
              isRoot: false,
              isFolder: false
            }
          ]);
        }),
        http.get('/api/subscriber/a095f8d4-d4a7-425a-9c74-70577e6adac3', () => {
          return HttpResponse.json({
            workspaceUuid: 'a095f8d4-d4a7-425a-9c74-70577e6adac3',
            subscriptionOwnerId: null,
            type: 'COMMUNITY',
            status: 'FREE',
            flags: {
              contentItemReportsLeft: -123,
              aiDimension: false,
              multiAccount: false
            },
            id: null,
            invoiceDateStart: null,
            invoiceDateEnd: null,
            currentAdsSpent: 0,
            cancelAtPeriodEnd: null
          });
        })
      ]
    }
  },
  decorators: [
    (Story) => {
      const [, setWorkspace] = useWorkspace();

      useEffect(() => {
        setWorkspace({
          id: '892aeaf9-c13d-441a-b304-518308261060',
          name: 'Storybook'
        } as Workspace);
      }, []);

      return <Story />;
    }
  ],
  args: {
    children: <div className='p-4'>Main Content Area</div>,
    desktopSidebar: <SidebarMenu />
  }
};

export default meta;
type Story = StoryObj<typeof PageLayout>;

export const Default: Story = {
  args: {
    sidebarWidth: '260'
  }
};

export const WithoutSidebar: Story = {
  args: {}
};

export const WithFrom: Story = {
  args: {
    withFrom: true,
    from: '/some-path'
  }
};
