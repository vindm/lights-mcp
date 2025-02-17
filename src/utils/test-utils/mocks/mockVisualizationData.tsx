export const mockVisualizationData = {
  isLoading: false,
  isProcessing: false,

  isError: false,
  isEmpty: false,
  isEmptyFiltered: false,
  showPlaceholder: false,
  loadedBreakdowns: ['adName'],
  includeThumbnail: true,
  xAxisColumns: ['dateStart'],
  yAxisColumns: ['spend'],
  seriesAxisColumns: ['countAdId', 'adName', 'thumbnailUrl'],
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
        propertyName: 'dateStart',
        name: null,
        timeBucket: 'WEEKLY',
        axisAssignment: 'X',
        fromTableColumns: true,
        aggregationType: null
      },
      {
        propertyName: 'adName',
        name: null,
        timeBucket: null,
        axisAssignment: 'SERIES',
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
          keys: ['dateStart'],
          scale: 'linear',
          relative: false,
          guidelines: true,
          thumbnails: true
        }
      },
      SERIES: {
        '0': {
          keys: ['countAdId'],
          scale: 'linear',
          relative: false,
          guidelines: true,
          thumbnails: true
        },
        '1': {
          keys: ['adName'],
          scale: 'linear',
          relative: false,
          guidelines: true,
          thumbnails: true
        },
        '2': {
          keys: ['thumbnailUrl'],
          scale: 'linear',
          relative: false,
          guidelines: true,
          thumbnails: true
        }
      }
    }
  },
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
  ],
  selectedColumns: ['spend'],
  settingsModel: {
    axesSettings: {
      Y: {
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
          }
        ],
        keyOptions: [
          {
            group: 'Monetary',
            label: <div />,
            renderFormat: 'MONEY',
            value: 'spend'
          }
        ]
      },
      X: {
        columns: [
          {
            propertyName: 'dateStart',
            name: null,
            timeBucket: 'WEEKLY',
            axisAssignment: 'X',
            fromTableColumns: true,
            aggregationType: null
          }
        ],
        keyOptions: [
          {
            group: 'Strings',
            label: <div />,
            renderFormat: 'STRING',
            value: 'dateStart'
          }
        ]
      },
      SERIES: {
        keyOptions: [
          {
            group: 'Numbers',
            label: <div />,
            renderFormat: 'NUMBER',
            value: 'countAdId'
          },
          {
            group: 'Strings',
            label: <div />,
            renderFormat: 'STRING',
            value: 'adName'
          },
          {
            group: '',
            label: <div />,
            renderFormat: 'IMAGE',
            value: 'thumbnailUrl'
          }
        ],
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
            propertyName: 'adName',
            name: null,
            timeBucket: null,
            axisAssignment: 'SERIES',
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
        ]
      }
    },
    modelValue: {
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
          keys: ['dateStart'],
          scale: 'linear',
          relative: false,
          guidelines: true,
          thumbnails: true
        }
      },
      SERIES: {
        '0': {
          keys: ['countAdId'],
          scale: 'linear',
          relative: false,
          guidelines: true,
          thumbnails: true
        },
        '1': {
          keys: ['adName'],
          scale: 'linear',
          relative: false,
          guidelines: true,
          thumbnails: true
        },
        '2': {
          keys: ['thumbnailUrl'],
          scale: 'linear',
          relative: false,
          guidelines: true,
          thumbnails: true
        }
      }
    },
    config: {
      breakdownAxis: 'SERIES',
      rowAxis: 'SERIES',
      columnAxis: 'X',
      useColumnsBaseColor: true,
      axes: {
        Y: {
          settings: {
            keys: true,
            scale: true,
            gridlines: true
          },
          min: 0,
          max: 1,
          sides: [0],
          defaultColumns: ['spend']
        },
        X: {
          settings: {
            keys: false,
            gridlines: true,
            thumbnails: true
          },
          min: 1,
          max: 1,
          sides: [0],
          requiredColumns: ['dateStart']
        },
        SERIES: {
          settings: {
            thumbnails: true
          },
          min: 1,
          sides: [0],
          requiredColumns: ['countAdId']
        }
      },
      handleAxisSettingsChange: () => null,
      handleVisualizationConfigChange: () => null
    }
  },
  adsAccountIds: ['76f447be-fa93-499e-adfe-7d7760fe708a'],
  data: [
    {
      adName: 'Review',
      clicks: 1839,
      countAdId: 4,
      dateStart: 1721631600000,
      reach: 160087,
      spend: 13872.28,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-417660358_1433384067244772_743593480836497172_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=6791afcab2e97a872523447629f23f518751b32676aecb648340315901e1e223'
    },
    {
      adName: 'Dating_GameShow',
      clicks: 2032,
      countAdId: 5,
      dateStart: 1722236400000,
      reach: 191413,
      spend: 13026.87,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-430610689_412643141402956_8835921327191760702_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=10c6de7458c380bf14523e2ee78445a519b9da3b7ecf8f3b8d56870d5927e0e9'
    },
    {
      adName: 'AIEnhanced_AIC',
      clicks: 1372,
      countAdId: 6,
      dateStart: 1721026800000,
      reach: 97919,
      spend: 12415.37,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-435247591_3574690836127932_9098339003077938038_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=23794b32512734ec4a15f2cf43e731e5ca3c261b18056019592150c03cfd6aee'
    },
    {
      adName: 'AIEnhanced_Video_BoFu_Animation_Pitch_AIC_V4',
      clicks: 1122,
      countAdId: 5,
      dateStart: 1721026800000,
      reach: 139380,
      spend: 11501.58,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-449716650_7763895857059849_2770061563702035432_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=8e6e741db99c78768dd52912f15655539f82aa191e96bb81fffcb2a2c9858060'
    },
    {
      adName: 'AIEnhanced_AIC',
      clicks: 1284,
      countAdId: 7,
      dateStart: 1722841200000,
      reach: 114681,
      spend: 10514.38,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-435247591_3574690836127932_9098339003077938038_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=23794b32512734ec4a15f2cf43e731e5ca3c261b18056019592150c03cfd6aee'
    },
    {
      adName: 'AIEnhanced_AIC',
      clicks: 1199,
      countAdId: 6,
      dateStart: 1721631600000,
      reach: 99574,
      spend: 10294.68,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-435247591_3574690836127932_9098339003077938038_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=23794b32512734ec4a15f2cf43e731e5ca3c261b18056019592150c03cfd6aee'
    },
    {
      adName: 'Arm_Video_BoFu_Commercial_Pitch_AIC_V2',
      clicks: 1166,
      countAdId: 5,
      dateStart: 1721631600000,
      reach: 145378,
      spend: 9755.45,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-451678100_1416834612358369_4589435749728501452_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=e36437edac2476b4d3ec206b62753a711be558983717e08f0bd3e97c591321ca'
    },
    {
      adName: 'Arm_Video_BoFu_Commercial_Pitch_AIC_V2',
      clicks: 1031,
      countAdId: 6,
      dateStart: 1722236400000,
      reach: 135111,
      spend: 8607.37,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-451678100_1416834612358369_4589435749728501452_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=e36437edac2476b4d3ec206b62753a711be558983717e08f0bd3e97c591321ca'
    },
    {
      adName: 'YouReDoingItWrong_Video_BoFu_Animation_Pitch_AIC_V3',
      clicks: 677,
      countAdId: 6,
      dateStart: 1722841200000,
      reach: 101964,
      spend: 8314.71,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-449719457_1009984143946926_4354527634517527722_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=4954de541b74d4cb3b279b8c09cf8ce3e88f593a25ef33292e7eab39ffa53dd3'
    },
    {
      adName: 'Arm_Video_BoFu_Commercial_Pitch_AIC_V2',
      clicks: 964,
      countAdId: 6,
      dateStart: 1722841200000,
      reach: 152690,
      spend: 8145.21,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-451678100_1416834612358369_4589435749728501452_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=e36437edac2476b4d3ec206b62753a711be558983717e08f0bd3e97c591321ca'
    },
    {
      adName: 'Review',
      clicks: 839,
      countAdId: 5,
      dateStart: 1722236400000,
      reach: 47718,
      spend: 5977.39,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-417660358_1433384067244772_743593480836497172_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=6791afcab2e97a872523447629f23f518751b32676aecb648340315901e1e223'
    },
    {
      adName: 'YouReDoingItWrong_Video_BoFu_Animation_Pitch_AIC_V3',
      clicks: 442,
      countAdId: 5,
      dateStart: 1721026800000,
      reach: 68207,
      spend: 5552.55,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-449719457_1009984143946926_4354527634517527722_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=4954de541b74d4cb3b279b8c09cf8ce3e88f593a25ef33292e7eab39ffa53dd3'
    },
    {
      adName: 'Review',
      clicks: 648,
      countAdId: 4,
      dateStart: 1721026800000,
      reach: 69336,
      spend: 5546.38,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-417660358_1433384067244772_743593480836497172_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=6791afcab2e97a872523447629f23f518751b32676aecb648340315901e1e223'
    },
    {
      adName: 'AIEnhanced_Video_BoFu_Animation_Pitch_AIC_V4',
      clicks: 496,
      countAdId: 6,
      dateStart: 1722236400000,
      reach: 65818,
      spend: 5347.35,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-449716650_7763895857059849_2770061563702035432_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=8e6e741db99c78768dd52912f15655539f82aa191e96bb81fffcb2a2c9858060'
    },
    {
      adName: 'UnderTheHood_Video_BoFu_Commercial_Pitch_AIC_NA',
      clicks: 469,
      countAdId: 5,
      dateStart: 1721631600000,
      reach: 34855,
      spend: 5216.55,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-438084605_984452989943471_3777539875819253561_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=fbf2778fbdeb5beb9dffd5e6c40af17bc09b60e1d19ea41bb6657e5b74954fe5'
    },
    {
      adName: 'YouReDoingItWrong_Video_BoFu_Animation_Pitch_AIC_V3',
      clicks: 457,
      countAdId: 6,
      dateStart: 1722236400000,
      reach: 63477,
      spend: 5179.55,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-449719457_1009984143946926_4354527634517527722_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=4954de541b74d4cb3b279b8c09cf8ce3e88f593a25ef33292e7eab39ffa53dd3'
    },
    {
      adName: 'SwipeUp_Video_BoFu_Animation_Serious_AIC_LogoPeople',
      clicks: 514,
      countAdId: 5,
      dateStart: 1721026800000,
      reach: 80923,
      spend: 5087.27,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-438050828_1630343241082642_2903122943856451772_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=25e7657bbed0a40f4957ce503c853c77c49097a32f12fa374b1bd2948a0f2be7'
    },
    {
      adName: 'Dating_GameShow',
      clicks: 741,
      countAdId: 5,
      dateStart: 1722841200000,
      reach: 57143,
      spend: 4812.71,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-430610689_412643141402956_8835921327191760702_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=10c6de7458c380bf14523e2ee78445a519b9da3b7ecf8f3b8d56870d5927e0e9'
    },
    {
      adName: 'AIEnhanced_Video_BoFu_Animation_Pitch_AIC_V4',
      clicks: 422,
      countAdId: 6,
      dateStart: 1722841200000,
      reach: 36248,
      spend: 4551.22,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-449716650_7763895857059849_2770061563702035432_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=8e6e741db99c78768dd52912f15655539f82aa191e96bb81fffcb2a2c9858060'
    },
    {
      adName: 'AIEnhanced_AIC',
      clicks: 603,
      countAdId: 6,
      dateStart: 1722236400000,
      reach: 43945,
      spend: 4477.01,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-435247591_3574690836127932_9098339003077938038_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=23794b32512734ec4a15f2cf43e731e5ca3c261b18056019592150c03cfd6aee'
    },
    {
      adName: 'UnderTheHood_Video_BoFu_Commercial_Pitch_AIC_NA',
      clicks: 489,
      countAdId: 5,
      dateStart: 1721026800000,
      reach: 31280,
      spend: 4437.08,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-438084605_984452989943471_3777539875819253561_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=fbf2778fbdeb5beb9dffd5e6c40af17bc09b60e1d19ea41bb6657e5b74954fe5'
    },
    {
      adName: 'UnderTheHood_Video_BoFu_Commercial_Pitch_AIC_NA',
      clicks: 419,
      countAdId: 5,
      dateStart: 1722841200000,
      reach: 35693,
      spend: 4172.21,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-438084605_984452989943471_3777539875819253561_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=fbf2778fbdeb5beb9dffd5e6c40af17bc09b60e1d19ea41bb6657e5b74954fe5'
    },
    {
      adName: 'AIEnhanced_Video_BoFu_Animation_Pitch_AIC_V4',
      clicks: 454,
      countAdId: 5,
      dateStart: 1721631600000,
      reach: 49336,
      spend: 4087.55,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-449716650_7763895857059849_2770061563702035432_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=8e6e741db99c78768dd52912f15655539f82aa191e96bb81fffcb2a2c9858060'
    },
    {
      adName: 'UnderTheHood_Video_BoFu_Commercial_Pitch_AIC_NA',
      clicks: 393,
      countAdId: 5,
      dateStart: 1722236400000,
      reach: 25381,
      spend: 3663.61,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-438084605_984452989943471_3777539875819253561_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=fbf2778fbdeb5beb9dffd5e6c40af17bc09b60e1d19ea41bb6657e5b74954fe5'
    },
    {
      adName: 'Review',
      clicks: 461,
      countAdId: 5,
      dateStart: 1722841200000,
      reach: 25584,
      spend: 3541.98,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-417660358_1433384067244772_743593480836497172_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=6791afcab2e97a872523447629f23f518751b32676aecb648340315901e1e223'
    },
    {
      adName: 'MartyEnhancedHimself_Video_BoFu_Video_Comedy_AIC_NA',
      clicks: 278,
      countAdId: 5,
      dateStart: 1722841200000,
      reach: 51451,
      spend: 3253.85,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-454044743_1205670660752104_6045389736447019481_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=b50606eca157fe69dfe422ba7388754af6d8aa369f9e3bed07373736f8b31a5c'
    },
    {
      adName: 'YouReDoingItWrong_Video_BoFu_Animation_Pitch_AIC_V3',
      clicks: 230,
      countAdId: 5,
      dateStart: 1721631600000,
      reach: 33571,
      spend: 2920.8,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-449719457_1009984143946926_4354527634517527722_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=4954de541b74d4cb3b279b8c09cf8ce3e88f593a25ef33292e7eab39ffa53dd3'
    },
    {
      adName: 'MadeForXMarble_Static_BoFu_Illustration_Serious_AIC_WMarketingVisionaries',
      clicks: 460,
      countAdId: 5,
      dateStart: 1721026800000,
      reach: 32298,
      spend: 2783.26,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-410679856_120208259616500609_4896608991066763390_n.png?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=0967bd8e2b3b25b4c28ca28f0daabf95341cac8829b26abc2098308b4dd27ea4'
    },
    {
      adName: 'AIEnhanced_AIC',
      clicks: 331,
      countAdId: 6,
      dateStart: 1723446000000,
      reach: 30150,
      spend: 2730.34,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-435247591_3574690836127932_9098339003077938038_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=23794b32512734ec4a15f2cf43e731e5ca3c261b18056019592150c03cfd6aee'
    },
    {
      adName: 'SpeakersDate',
      clicks: 1138,
      countAdId: 2,
      dateStart: 1721026800000,
      reach: 155257,
      spend: 2575.01,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-449861914_120208972226010609_8748203088316803222_n.png?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=b72af36307f6fffb79c4bd20c13323a1b4403915e9bd1ee6af02352b7f4bbc63'
    },
    {
      adName: 'DonutBribery_Video_BoFu_Video_Comedy_AddCapacity_AICVersion',
      clicks: 281,
      countAdId: 5,
      dateStart: 1722841200000,
      reach: 42356,
      spend: 2511.42,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-441256096_1848753985623354_768936457833084052_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=03d860866495e4ab301ebdf78600f4b1b656bab43f313778de9c1a157e303f28'
    },
    {
      adName: 'Arm_Video_BoFu_Commercial_Pitch_AIC_V2',
      clicks: 284,
      countAdId: 6,
      dateStart: 1723446000000,
      reach: 46993,
      spend: 2383.89,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-451678100_1416834612358369_4589435749728501452_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=e36437edac2476b4d3ec206b62753a711be558983717e08f0bd3e97c591321ca'
    },
    {
      adName: 'YouReDoingItWrong_Video_BoFu_Animation_Pitch_AIC_V3',
      clicks: 184,
      countAdId: 5,
      dateStart: 1723446000000,
      reach: 29416,
      spend: 2358.82,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-438211048_1807891936369631_8791112768304054321_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=079cddd8f0b7e8fbf776aa27a57aad487b531b62833be8fb19c46ee1d73869e6'
    },
    {
      adName: 'MadeForXMarble_Static_BoFu_Illustration_Serious_AIC_WMarketingVisionaries',
      clicks: 294,
      countAdId: 5,
      dateStart: 1722236400000,
      reach: 20176,
      spend: 2060.13,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-410679856_120208259616500609_4896608991066763390_n.png?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=0967bd8e2b3b25b4c28ca28f0daabf95341cac8829b26abc2098308b4dd27ea4'
    },
    {
      adName: 'MadeForXMarble_Static_BoFu_Illustration_Serious_AIC_WMarketingVisionaries',
      clicks: 287,
      countAdId: 5,
      dateStart: 1721631600000,
      reach: 21097,
      spend: 1947.94,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-410679856_120208259616500609_4896608991066763390_n.png?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=0967bd8e2b3b25b4c28ca28f0daabf95341cac8829b26abc2098308b4dd27ea4'
    },
    {
      adName: 'MadeForXMarble_Static_BoFu_Illustration_Serious_AIC_FCreativeLeaders',
      clicks: 459,
      countAdId: 5,
      dateStart: 1721026800000,
      reach: 18576,
      spend: 1422.28,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-438155261_120208431668900609_4663396784880549419_n.png?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=cbda9794292665587abd94577e7b0f854799d4f3253c8afde3809cf8051235a2'
    },
    {
      adName: 'NewAds_Free',
      clicks: 92,
      countAdId: 1,
      dateStart: 1721026800000,
      reach: 24819,
      spend: 1375.99,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-7930640977004627999.jpeg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=bee6477731c8b91577c317ed5456deee06d8e51acc1892cfd502ae91acae51a1'
    },
    {
      adName: 'SwipeUp_Video_BoFu_Animation_Serious_AIC_LogoPeople',
      clicks: 152,
      countAdId: 5,
      dateStart: 1721631600000,
      reach: 20713,
      spend: 1313,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-438050828_1630343241082642_2903122943856451772_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=25e7657bbed0a40f4957ce503c853c77c49097a32f12fa374b1bd2948a0f2be7'
    },
    {
      adName: 'AIEnhanced_Video_BoFu_Animation_Pitch_AIC_V4',
      clicks: 118,
      countAdId: 5,
      dateStart: 1723446000000,
      reach: 9086,
      spend: 1240.1,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-449716650_7763895857059849_2770061563702035432_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=8e6e741db99c78768dd52912f15655539f82aa191e96bb81fffcb2a2c9858060'
    },
    {
      adName: 'NewAds_Free',
      clicks: 69,
      countAdId: 1,
      dateStart: 1721631600000,
      reach: 19872,
      spend: 1095.57,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-7930640977004627999.jpeg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=bee6477731c8b91577c317ed5456deee06d8e51acc1892cfd502ae91acae51a1'
    },
    {
      adName: 'UnderTheHood_Video_BoFu_Commercial_Pitch_AIC_NA',
      clicks: 121,
      countAdId: 4,
      dateStart: 1723446000000,
      reach: 9676,
      spend: 1052.66,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-438084605_984452989943471_3777539875819253561_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=fbf2778fbdeb5beb9dffd5e6c40af17bc09b60e1d19ea41bb6657e5b74954fe5'
    },
    {
      adName: 'Static_V6_Testimonial',
      clicks: 92,
      countAdId: 1,
      dateStart: 1722236400000,
      reach: 29329,
      spend: 1025.38,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-450589461_120208969040040609_5132673511085629761_n.png?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=199c91604dfaeeadda1361fa3e728ce50cd1a8a8aa9f99c90ab0209d25d18523'
    },
    {
      adName: 'UGC_Kyle',
      clicks: 433,
      countAdId: 2,
      dateStart: 1721631600000,
      reach: 57127,
      spend: 956.29,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-310131113_2294158330731379_1647683550476743854_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=8fbadfaf35aed5fa1816235f4fc7b7609383cf0c3bddf66ed493059cd1254404'
    },
    {
      adName: 'MadeForXMarble_Static_BoFu_Illustration_Serious_AIC_FCreativeLeaders',
      clicks: 244,
      countAdId: 4,
      dateStart: 1721631600000,
      reach: 9970,
      spend: 937.11,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-438155261_120208431668900609_4663396784880549419_n.png?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=cbda9794292665587abd94577e7b0f854799d4f3253c8afde3809cf8051235a2'
    },
    {
      adName: 'Review',
      clicks: 106,
      countAdId: 5,
      dateStart: 1723446000000,
      reach: 7048,
      spend: 906,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-417660358_1433384067244772_743593480836497172_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=6791afcab2e97a872523447629f23f518751b32676aecb648340315901e1e223'
    },
    {
      adName: 'CreativeBottleneckBlues_SongPreview',
      clicks: 5728,
      countAdId: 6,
      dateStart: 1722236400000,
      reach: 50933,
      spend: 882.23,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-452925951_843772634348369_5011950211959179661_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=ac060028daf0c234b7be4d105bbf93574121fe2cf424f52631834a41bde1466e'
    },
    {
      adName: 'Static',
      clicks: 739,
      countAdId: 3,
      dateStart: 1721026800000,
      reach: 67828,
      spend: 875.28,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-415532897_120202608657070609_4125421970659911993_n.png?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=23d878834c584eb75d48eafd760f27c00f34958ed44f64b724917ff4c43bd53c'
    },
    {
      adName: 'UGC_Kyle',
      clicks: 365,
      countAdId: 2,
      dateStart: 1721026800000,
      reach: 54987,
      spend: 835.03,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-310131113_2294158330731379_1647683550476743854_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=8fbadfaf35aed5fa1816235f4fc7b7609383cf0c3bddf66ed493059cd1254404'
    },
    {
      adName: 'Static_V6_Testimonial',
      clicks: 70,
      countAdId: 1,
      dateStart: 1722841200000,
      reach: 14512,
      spend: 829.96,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-450589461_120208969040040609_5132673511085629761_n.png?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=199c91604dfaeeadda1361fa3e728ce50cd1a8a8aa9f99c90ab0209d25d18523'
    },
    {
      adName: 'NewAds_Free',
      clicks: 62,
      countAdId: 1,
      dateStart: 1722236400000,
      reach: 14625,
      spend: 769.22,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-7930640977004627999.jpeg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=bee6477731c8b91577c317ed5456deee06d8e51acc1892cfd502ae91acae51a1'
    },
    {
      adName: 'UGC_Kyle',
      clicks: 307,
      countAdId: 2,
      dateStart: 1722236400000,
      reach: 37948,
      spend: 723.71,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-310131113_2294158330731379_1647683550476743854_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=8fbadfaf35aed5fa1816235f4fc7b7609383cf0c3bddf66ed493059cd1254404'
    },
    {
      adName: 'SpeakersDate',
      clicks: 310,
      countAdId: 2,
      dateStart: 1721631600000,
      reach: 39695,
      spend: 715.35,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-449861914_120208972226010609_8748203088316803222_n.png?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=b72af36307f6fffb79c4bd20c13323a1b4403915e9bd1ee6af02352b7f4bbc63'
    },
    {
      adName: 'CreativeBottleneckBlues_SongPreview',
      clicks: 14994,
      countAdId: 4,
      dateStart: 1721631600000,
      reach: 189656,
      spend: 701.44,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-452925951_843772634348369_5011950211959179661_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=ac060028daf0c234b7be4d105bbf93574121fe2cf424f52631834a41bde1466e'
    },
    {
      adName: 'Static',
      clicks: 596,
      countAdId: 4,
      dateStart: 1722236400000,
      reach: 48986,
      spend: 663.17,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-415532897_120202608657070609_4125421970659911993_n.png?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=23d878834c584eb75d48eafd760f27c00f34958ed44f64b724917ff4c43bd53c'
    },
    {
      adName: 'Dating_GameShow',
      clicks: 102,
      countAdId: 5,
      dateStart: 1723446000000,
      reach: 7138,
      spend: 628.76,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-430610689_412643141402956_8835921327191760702_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=10c6de7458c380bf14523e2ee78445a519b9da3b7ecf8f3b8d56870d5927e0e9'
    },
    {
      adName: 'Static',
      clicks: 439,
      countAdId: 5,
      dateStart: 1722841200000,
      reach: 39929,
      spend: 620.81,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-415532897_120202608657070609_4125421970659911993_n.png?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=23d878834c584eb75d48eafd760f27c00f34958ed44f64b724917ff4c43bd53c'
    },
    {
      adName: 'Arm_Video_BoFu_Commercial_Pitch_AIC_V2',
      clicks: 67,
      countAdId: 1,
      dateStart: 1721026800000,
      reach: 4214,
      spend: 585.27,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-451678100_1416834612358369_4589435749728501452_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=e36437edac2476b4d3ec206b62753a711be558983717e08f0bd3e97c591321ca'
    },
    {
      adName: 'Static',
      clicks: 567,
      countAdId: 3,
      dateStart: 1721631600000,
      reach: 46292,
      spend: 582.28,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-415532897_120202608657070609_4125421970659911993_n.png?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=23d878834c584eb75d48eafd760f27c00f34958ed44f64b724917ff4c43bd53c'
    },
    {
      adName: 'SelfieStatue_AIC',
      clicks: 161,
      countAdId: 6,
      dateStart: 1721026800000,
      reach: 10634,
      spend: 550.98,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-437695460_120207339925620609_7041898074692992206_n.png?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=d4c8c3fe2418ae363b35b3f60ffd6d105daf37069a2350ab64d8cbde5c1b6b84'
    },
    {
      adName: 'AnimalPlanet_Video_BoFu_Commercial_Comedy_Efficiency_NA',
      clicks: 57,
      countAdId: 5,
      dateStart: 1721026800000,
      reach: 4292,
      spend: 447.74,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-434258930_421094637472717_1368219055736904165_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=c47521d0a6e249556551cdbdf1ad23aa864c8a3bb391b0d665e5071c7aef1aa2'
    },
    {
      adName: 'UGC_Kyle',
      clicks: 173,
      countAdId: 2,
      dateStart: 1722841200000,
      reach: 17647,
      spend: 421.87,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-310131113_2294158330731379_1647683550476743854_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=8fbadfaf35aed5fa1816235f4fc7b7609383cf0c3bddf66ed493059cd1254404'
    },
    {
      adName: 'SwipeUp_Video_BoFu_Animation_Serious_AIC_LogoPeople',
      clicks: 51,
      countAdId: 6,
      dateStart: 1722236400000,
      reach: 6300,
      spend: 388.72,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-438050828_1630343241082642_2903122943856451772_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=25e7657bbed0a40f4957ce503c853c77c49097a32f12fa374b1bd2948a0f2be7'
    },
    {
      adName: 'CreativeBottleneckBlues_SongPreview',
      clicks: 435,
      countAdId: 7,
      dateStart: 1722841200000,
      reach: 10677,
      spend: 384.06,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-452925951_843772634348369_5011950211959179661_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=ac060028daf0c234b7be4d105bbf93574121fe2cf424f52631834a41bde1466e'
    },
    {
      adName: 'MartyEnhancedHimself_Video_BoFu_Video_Comedy_AIC_NA',
      clicks: 41,
      countAdId: 5,
      dateStart: 1723446000000,
      reach: 6002,
      spend: 382.35,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-454044743_1205670660752104_6045389736447019481_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=b50606eca157fe69dfe422ba7388754af6d8aa369f9e3bed07373736f8b31a5c'
    },
    {
      adName: 'Static_V6_Testimonial',
      clicks: 36,
      countAdId: 1,
      dateStart: 1721631600000,
      reach: 8970,
      spend: 347.15,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-450589461_120208969040040609_5132673511085629761_n.png?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=199c91604dfaeeadda1361fa3e728ce50cd1a8a8aa9f99c90ab0209d25d18523'
    },
    {
      adName: 'NewAds_Free',
      clicks: 21,
      countAdId: 1,
      dateStart: 1722841200000,
      reach: 4088,
      spend: 251.53,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-7930640977004627999.jpeg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=bee6477731c8b91577c317ed5456deee06d8e51acc1892cfd502ae91acae51a1'
    },
    {
      adName: 'DonutBribery_Video_BoFu_Video_Comedy_AddCapacity_AICVersion',
      clicks: 22,
      countAdId: 3,
      dateStart: 1723446000000,
      reach: 3648,
      spend: 208.37,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-441256096_1848753985623354_768936457833084052_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=03d860866495e4ab301ebdf78600f4b1b656bab43f313778de9c1a157e303f28'
    },
    {
      adName: 'AnimalPlanet_Video_BoFu_Commercial_Comedy_Efficiency_NA',
      clicks: 27,
      countAdId: 5,
      dateStart: 1721631600000,
      reach: 2652,
      spend: 185.39,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-434258930_421094637472717_1368219055736904165_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=c47521d0a6e249556551cdbdf1ad23aa864c8a3bb391b0d665e5071c7aef1aa2'
    },
    {
      adName: 'Static',
      clicks: 84,
      countAdId: 5,
      dateStart: 1723446000000,
      reach: 7175,
      spend: 127.28,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-415532897_120202608657070609_4125421970659911993_n.png?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=23d878834c584eb75d48eafd760f27c00f34958ed44f64b724917ff4c43bd53c'
    },
    {
      adName: 'AnimalPlanet_Video_BoFu_Commercial_Comedy_Efficiency_NA',
      clicks: 28,
      countAdId: 5,
      dateStart: 1722236400000,
      reach: 2131,
      spend: 109.98,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-434258930_421094637472717_1368219055736904165_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=c47521d0a6e249556551cdbdf1ad23aa864c8a3bb391b0d665e5071c7aef1aa2'
    },
    {
      adName: 'UGC_Kyle',
      clicks: 40,
      countAdId: 2,
      dateStart: 1723446000000,
      reach: 4589,
      spend: 96.9,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-310131113_2294158330731379_1647683550476743854_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=8fbadfaf35aed5fa1816235f4fc7b7609383cf0c3bddf66ed493059cd1254404'
    },
    {
      adName: 'DonutBribery_Video_BoFu_Video_Comedy_AddCapacity_AICVersion',
      clicks: 10,
      countAdId: 5,
      dateStart: 1721026800000,
      reach: 1699,
      spend: 89.14,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-438046569_7753925721320418_7910239091223047297_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=bc4fb0f81e1225a6fb9582aca8fc7221f7dd2413459b678097079cd9fc92da67'
    },
    {
      adName: 'MadeForXMarble_Static_BoFu_Illustration_Serious_AIC_WMarketingVisionaries',
      clicks: 10,
      countAdId: 5,
      dateStart: 1722841200000,
      reach: 782,
      spend: 75.31,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-410679856_120208259616500609_4896608991066763390_n.png?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=0967bd8e2b3b25b4c28ca28f0daabf95341cac8829b26abc2098308b4dd27ea4'
    },
    {
      adName: 'CreativeBottleneckBlues_SongPreview',
      clicks: 63,
      countAdId: 7,
      dateStart: 1723446000000,
      reach: 1535,
      spend: 49.69,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-452925951_843772634348369_5011950211959179661_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=ac060028daf0c234b7be4d105bbf93574121fe2cf424f52631834a41bde1466e'
    },
    {
      adName: 'SelfieStatue_AIC',
      clicks: 28,
      countAdId: 6,
      dateStart: 1721631600000,
      reach: 1228,
      spend: 49.57,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-437695460_120207339925620609_7041898074692992206_n.png?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=d4c8c3fe2418ae363b35b3f60ffd6d105daf37069a2350ab64d8cbde5c1b6b84'
    },
    {
      adName: 'MadeForXMarble_Static_BoFu_Illustration_Serious_AIC_FCreativeLeaders',
      clicks: 26,
      countAdId: 5,
      dateStart: 1722236400000,
      reach: 999,
      spend: 42.7,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-438155261_120208431668900609_4663396784880549419_n.png?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=cbda9794292665587abd94577e7b0f854799d4f3253c8afde3809cf8051235a2'
    },
    {
      adName: 'SwipeUp_Video_BoFu_Animation_Serious_AIC_LogoPeople',
      clicks: 2,
      countAdId: 6,
      dateStart: 1722841200000,
      reach: 186,
      spend: 12.04,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-438050828_1630343241082642_2903122943856451772_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=25e7657bbed0a40f4957ce503c853c77c49097a32f12fa374b1bd2948a0f2be7'
    },
    {
      adName: 'Static_V6_Testimonial',
      clicks: 1,
      countAdId: 1,
      dateStart: 1723446000000,
      reach: 338,
      spend: 10.96,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-450589461_120208969040040609_5132673511085629761_n.png?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=199c91604dfaeeadda1361fa3e728ce50cd1a8a8aa9f99c90ab0209d25d18523'
    },
    {
      adName: 'AnimalPlanet_Video_BoFu_Commercial_Comedy_Efficiency_NA',
      clicks: 3,
      countAdId: 5,
      dateStart: 1722841200000,
      reach: 171,
      spend: 10.95,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-434258930_421094637472717_1368219055736904165_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=c47521d0a6e249556551cdbdf1ad23aa864c8a3bb391b0d665e5071c7aef1aa2'
    },
    {
      adName: 'NewAds_Free',
      clicks: 0,
      countAdId: 1,
      dateStart: 1723446000000,
      reach: 122,
      spend: 6.08,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-7930640977004627999.jpeg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=bee6477731c8b91577c317ed5456deee06d8e51acc1892cfd502ae91acae51a1'
    },
    {
      adName: 'MadeForXMarble_Static_BoFu_Illustration_Serious_AIC_FCreativeLeaders',
      clicks: 1,
      countAdId: 5,
      dateStart: 1722841200000,
      reach: 130,
      spend: 4.05,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-438155261_120208431668900609_4663396784880549419_n.png?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=cbda9794292665587abd94577e7b0f854799d4f3253c8afde3809cf8051235a2'
    },
    {
      adName: 'SelfieStatue_AIC',
      clicks: 0,
      countAdId: 5,
      dateStart: 1722236400000,
      reach: 78,
      spend: 3.26,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-437695460_120207339925620609_7041898074692992206_n.png?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=d4c8c3fe2418ae363b35b3f60ffd6d105daf37069a2350ab64d8cbde5c1b6b84'
    },
    {
      adName: 'SwipeUp_Video_BoFu_Animation_Serious_AIC_LogoPeople',
      clicks: 0,
      countAdId: 5,
      dateStart: 1723446000000,
      reach: 0,
      spend: 0,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-438050828_1630343241082642_2903122943856451772_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=25e7657bbed0a40f4957ce503c853c77c49097a32f12fa374b1bd2948a0f2be7'
    },
    {
      adName: 'SelfieStatue_AIC',
      clicks: 0,
      countAdId: 5,
      dateStart: 1722841200000,
      reach: 0,
      spend: 0,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-437695460_120207339925620609_7041898074692992206_n.png?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=d4c8c3fe2418ae363b35b3f60ffd6d105daf37069a2350ab64d8cbde5c1b6b84'
    },
    {
      adName: 'SelfieStatue_AIC',
      clicks: 0,
      countAdId: 4,
      dateStart: 1723446000000,
      reach: 0,
      spend: 0,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-437695460_120207339925620609_7041898074692992206_n.png?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=d4c8c3fe2418ae363b35b3f60ffd6d105daf37069a2350ab64d8cbde5c1b6b84'
    },
    {
      adName: 'MadeForXMarble_Static_BoFu_Illustration_Serious_AIC_FCreativeLeaders',
      clicks: 0,
      countAdId: 4,
      dateStart: 1723446000000,
      reach: 0,
      spend: 0,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-438155261_120208431668900609_4663396784880549419_n.png?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=cbda9794292665587abd94577e7b0f854799d4f3253c8afde3809cf8051235a2'
    },
    {
      adName: 'AnimalPlanet_Video_BoFu_Commercial_Comedy_Efficiency_NA',
      clicks: 0,
      countAdId: 3,
      dateStart: 1723446000000,
      reach: 0,
      spend: 0,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-434258930_421094637472717_1368219055736904165_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=c47521d0a6e249556551cdbdf1ad23aa864c8a3bb391b0d665e5071c7aef1aa2'
    },
    {
      adName: 'SpeakersDate',
      clicks: 0,
      countAdId: 2,
      dateStart: 1722841200000,
      reach: 0,
      spend: 0,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-449861914_120208972226010609_8748203088316803222_n.png?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=b72af36307f6fffb79c4bd20c13323a1b4403915e9bd1ee6af02352b7f4bbc63'
    },
    {
      adName: 'Static_V6_Testimonial',
      clicks: 0,
      countAdId: 1,
      dateStart: 1721026800000,
      reach: 0,
      spend: 0,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-450589461_120208969040040609_5132673511085629761_n.png?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=199c91604dfaeeadda1361fa3e728ce50cd1a8a8aa9f99c90ab0209d25d18523'
    },
    {
      adName: 'DonutBribery_Video_BoFu_Video_Comedy_AddCapacity_AICVersion',
      clicks: 0,
      countAdId: 4,
      dateStart: 1721631600000,
      reach: 0,
      spend: 0,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-438046569_7753925721320418_7910239091223047297_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=bc4fb0f81e1225a6fb9582aca8fc7221f7dd2413459b678097079cd9fc92da67'
    },
    {
      adName: 'SpeakersDate',
      clicks: 0,
      countAdId: 2,
      dateStart: 1722236400000,
      reach: 0,
      spend: 0,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-449861914_120208972226010609_8748203088316803222_n.png?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=b72af36307f6fffb79c4bd20c13323a1b4403915e9bd1ee6af02352b7f4bbc63'
    },
    {
      adName: 'SpeakersDate',
      clicks: 0,
      countAdId: 2,
      dateStart: 1723446000000,
      reach: 0,
      spend: 0,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-449861914_120208972226010609_8748203088316803222_n.png?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=b72af36307f6fffb79c4bd20c13323a1b4403915e9bd1ee6af02352b7f4bbc63'
    },
    {
      adName: 'DonutBribery_Video_BoFu_Video_Comedy_AddCapacity_AICVersion',
      clicks: 0,
      countAdId: 5,
      dateStart: 1722236400000,
      reach: 0,
      spend: 0,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-441256096_1848753985623354_768936457833084052_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=03d860866495e4ab301ebdf78600f4b1b656bab43f313778de9c1a157e303f28'
    },
    {
      adName: 'MadeForXMarble_Static_BoFu_Illustration_Serious_AIC_WMarketingVisionaries',
      clicks: 0,
      countAdId: 2,
      dateStart: 1723446000000,
      reach: 0,
      spend: 0,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-410679856_120208259616500609_4896608991066763390_n.png?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=0967bd8e2b3b25b4c28ca28f0daabf95341cac8829b26abc2098308b4dd27ea4'
    },
    {
      adName: 'Dating_GameShow',
      clicks: 0,
      countAdId: 5,
      dateStart: 1721631600000,
      reach: 0,
      spend: 0,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-430610689_412643141402956_8835921327191760702_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=10c6de7458c380bf14523e2ee78445a519b9da3b7ecf8f3b8d56870d5927e0e9'
    },
    {
      adName: 'MartyEnhancedHimself_Video_BoFu_Video_Comedy_AIC_NA',
      clicks: 0,
      countAdId: 5,
      dateStart: 1721631600000,
      reach: 0,
      spend: 0,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-454044743_1205670660752104_6045389736447019481_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=b50606eca157fe69dfe422ba7388754af6d8aa369f9e3bed07373736f8b31a5c'
    },
    {
      adName: 'MartyEnhancedHimself_Video_BoFu_Video_Comedy_AIC_NA',
      clicks: 0,
      countAdId: 5,
      dateStart: 1722236400000,
      reach: 0,
      spend: 0,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-454044743_1205670660752104_6045389736447019481_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=b50606eca157fe69dfe422ba7388754af6d8aa369f9e3bed07373736f8b31a5c'
    },
    {
      adName: 'Dating_GameShow',
      clicks: 0,
      countAdId: 5,
      dateStart: 1721026800000,
      reach: 0,
      spend: 0,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-430610689_412643141402956_8835921327191760702_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=10c6de7458c380bf14523e2ee78445a519b9da3b7ecf8f3b8d56870d5927e0e9'
    },
    {
      adName: 'MartyEnhancedHimself_Video_BoFu_Video_Comedy_AIC_NA',
      clicks: 0,
      countAdId: 5,
      dateStart: 1721026800000,
      reach: 0,
      spend: 0,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-454044743_1205670660752104_6045389736447019481_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=b50606eca157fe69dfe422ba7388754af6d8aa369f9e3bed07373736f8b31a5c'
    },
    {
      adName: 'CreativeBottleneckBlues_SongPreview',
      clicks: 0,
      countAdId: 6,
      dateStart: 1721026800000,
      reach: 0,
      spend: 0,
      thumbnailUrl:
        'https://storage.superads.ai/small-thumbnail-452925951_843772634348369_5011950211959179661_n.jpg?x-id=GetObject&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=ASIA5XBHZWV7VX3HBGVF%2F20240814%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20240814T094915Z&X-Amz-Expires=86400&X-Amz-Security-Token=IQoJb3JpZ2luX2VjEML%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEaCXVzLXdlc3QtMiJIMEYCIQD%2Bj6xx7HsKDfceNV6CLwQojUVcgn47XlLuxm4fG9fi4QIhAJHNZWesbbAsMtXoDVZvZoDpQOzWKlhntsVMn6Hj%2BolxKoQFCLv%2F%2F%2F%2F%2F%2F%2F%2F%2F%2FwEQBRoMOTQyODI4Nzk1MjYzIgwS14KCa98SGuI6BuIq2AQX2sQOUKbKxNeAe%2FokwuwD7PfxP5HG2h11AzROdEO5RjFNqkUBDmTOWrJ%2BVTI5aHUbvIcDWJ%2FR2q95vnhlqqC8Z%2Bs9Pmsa3AtaO5fzPh1gHbLb1%2BrGT%2BE%2Fiu1f9qC6GNkbOpCwPq6jLjnMh5E0DZufLA1H08nsYqarokiY0RB8kQ%2F0GwDiw4FKzW0Vi%2BwIZii1Wjx4CGbVZrMKGHWOE818GpwVn1c%2BMme2xOZAY4%2F%2BGl2kYyfPwwbG%2Fg6NjDMeeJQcEeFtOMHkjEv8cvYpSsT46KrMfRMTHDwnbRmgS8HkeZc%2FeawnLtHQ5ZeMQfqzxXcXIviIKuRScH9bwmopx9ev2%2FsosnjKfGEphADEaHpyAdG5qfV%2BCf28dM1JDKYrvVvNhFpfYy%2Fdp6BCmeM7CmNEzkqId5KQGwgnxf%2Fr40F02V9ZT9GkWd3RXuDNwEk%2FqxRwKQeAb8KQaX2DsHNIZOJM1h336Lzq9pcJjVg2WnKRwlekIRgg7GVBPigCTo7f3Kn8aNlu4HfNkTtxWr3N3Q5ifiMp%2Fv4Isj32Sj%2BbNOYuO3XibwX9UPFzbYp0V%2FG4cRJ3UUF%2BGT1Zi0hjXvwt2DFi6HIyI4qSiYhendjLaFlBFcn5euyD7fVHAdJGdt36EqcrU6zp4N8F%2FM0OSHnzdgd3brGs7oTja2yfVMs912TiWimwjEESa6KYVjEiam8DSJnly5qwvCNgqEf7UCwkWVEMFVB5Q5h7Wzi0xpSfoUBWrNZDWwJvvOGmu0Emtig7Nt0TDnAXTEQAm8ougS2HCyuAU6Dbl8D65IownPbxtQY6mQFKcj%2F6sSOjGaWOidXk9EHJip4BzGJ3O8GSDN2TywJSu8NGhPQOdPwNfrlkMcbOX8PHvogNyJsZau3d5DUiHCVv240RHZV%2BNddU%2BM38qu4KCQwU%2B3nv7YY1XltNJzZhQPjgTMw6fGgFYJ9xs8Vozd0Bo2CqW14sULfIaARMTSspEyzbRMO1Z0gLmpMgDZm0h1DBF3jUTxjooGk%3D&X-Amz-SignedHeaders=host&X-Amz-Signature=ac060028daf0c234b7be4d105bbf93574121fe2cf424f52631834a41bde1466e'
    }
  ]
};
