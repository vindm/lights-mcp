import { CUSTOM_LAST_UNIT } from '#/packages/model/types/CustomLastUnitType';
import { LOGICAL_OPERATOR, NUMERIC_COMPARISON } from '#/src/components/filters/filter/enums';
import { CategorizationReportRules } from './types';

export const defaultSegments = ({ scaledSpendThreshold, roas }: CategorizationReportRules) => [
  { icon: '🚀', name: 'New', filters: [], launchDateWithin: { n: 14, unit: CUSTOM_LAST_UNIT.DAY } },
  {
    icon: '🎢',
    name: 'Scaled',
    filters: [
      {
        operator: LOGICAL_OPERATOR.AND,
        conditions: [
          {
            propertyName: 'spend',
            operator: NUMERIC_COMPARISON.GREATER_THAN,
            value: scaledSpendThreshold || '500'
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
        operator: LOGICAL_OPERATOR.AND,
        conditions: [
          {
            propertyName: 'spend',
            operator: NUMERIC_COMPARISON.GREATER_THAN_EQUAL,
            value: scaledSpendThreshold || '500'
          },
          roas
            ? {
                propertyName: 'roas',
                operator: NUMERIC_COMPARISON.GREATER_THAN,
                value: roas
              }
            : {
                propertyName: 'conversionScore',
                operator: NUMERIC_COMPARISON.GREATER_THAN,
                value: '50'
              }
        ]
      }
    ]
  },
  {
    icon: '👎 ',
    name: 'Losers',
    filters: [
      {
        operator: LOGICAL_OPERATOR.AND,
        conditions: [
          {
            propertyName: 'spend',
            operator: NUMERIC_COMPARISON.GREATER_THAN_EQUAL,
            value: scaledSpendThreshold || '500'
          },
          {
            propertyName: 'conversionScore',
            operator: NUMERIC_COMPARISON.LESS_THAN,
            value: '40'
          }
        ]
      }
    ]
  }
];

export const CATEGORIZATION_CONFIG = {
  defaultColumns: [
    'spend',
    'clicks',
    'hookScore',
    'clickScore',
    'conversionScore',
    'purchases',
    'roas'
  ],
  requiredColumns: ['countAdId']
};
