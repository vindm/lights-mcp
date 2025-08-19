export const DEFAULT_SEGMENTS = [
  { icon: '🙏🏻', name: 'New', filters: [] },
  {
    icon: '🎢',
    name: 'Scaled',
    filters: [
      {
        operator: 'AND',
        conditions: [
          {
            propertyName: 'spend',
            operator: 'GREATER_THAN',
            value: '500'
          }
        ]
      }
    ]
  },
  {
    icon: '🏆',
    name: 'Winners',
    filters: [
      {
        operator: 'AND',
        conditions: [
          {
            propertyName: 'spend',
            operator: 'GREATER_THAN_EQUAL',
            value: '500'
          },
          {
            propertyName: 'roas',
            operator: 'GREATER_THAN',
            value: '3'
          }
        ]
      }
    ]
  },
  {
    icon: '👎 ',
    name: 'Failed',
    filters: [
      {
        operator: 'AND',
        conditions: [
          {
            propertyName: 'clicksCost',
            operator: 'GREATER_THAN',
            value: '10'
          }
        ]
      }
    ]
  }
];
