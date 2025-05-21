import { FieldRenderFormat } from '#/packages/model-field/types/ModelField';
import { groupVisualizationColumnKeysByFormat } from '../groupVisualizationColumnKeysByFormat';

const createMockField = (propertyName: string, renderFormat: FieldRenderFormat, name = '') => ({
  propertyName,
  name: name || propertyName,
  renderFormat
});

describe('groupVisualizationColumnKeysByFormat', () => {
  it('groups columns by renderFormat', () => {
    const modelFieldsMap = new Map([
      ['clicks', createMockField('clicks', FieldRenderFormat.NUMBER)],
      ['impressions', createMockField('impressions', FieldRenderFormat.NUMBER)],
      ['revenue', createMockField('revenue', FieldRenderFormat.MONEY)]
    ]);

    const columns = [
      { propertyName: 'clicks' },
      { propertyName: 'revenue' },
      { propertyName: 'impressions' }
    ];

    const result = groupVisualizationColumnKeysByFormat({ columns, modelFieldsMap });

    expect(result).toEqual([
      {
        groupId: FieldRenderFormat.NUMBER,
        keys: ['clicks', 'impressions'],
        firstKey: 'clicks'
      },
      {
        groupId: FieldRenderFormat.MONEY,
        keys: ['revenue'],
        firstKey: 'revenue'
      }
    ]);
  });

  it('splits MONEY format into MONEY_cost if field name starts with "Cost"', () => {
    const modelFieldsMap = new Map([
      ['costPerClick', createMockField('costPerClick', FieldRenderFormat.MONEY, 'Cost per click')],
      ['costTotal', createMockField('costTotal', FieldRenderFormat.MONEY, 'Cost Total')]
    ]);

    const columns = [{ propertyName: 'costPerClick' }, { propertyName: 'costTotal' }];

    const result = groupVisualizationColumnKeysByFormat({ columns, modelFieldsMap });

    expect(result).toEqual([
      {
        groupId: FieldRenderFormat.MONEY + '_cost',
        keys: ['costPerClick', 'costTotal'],
        firstKey: 'costPerClick'
      }
    ]);
  });

  it('uses STRING format for customBreakdown columns', () => {
    const columns = [
      { propertyName: 'custom1', customBreakdown: true },
      { propertyName: 'custom2', customBreakdown: true }
    ];

    const result = groupVisualizationColumnKeysByFormat({ columns });

    expect(result).toEqual([
      {
        groupId: FieldRenderFormat.STRING,
        keys: ['custom1', 'custom2'],
        firstKey: 'custom1'
      }
    ]);
  });

  it('preserves the original order of groups', () => {
    const modelFieldsMap = new Map([
      ['revenue', createMockField('revenue', FieldRenderFormat.MONEY)],
      ['clicks', createMockField('clicks', FieldRenderFormat.NUMBER)],
      ['costPerClick', createMockField('costPerClick', FieldRenderFormat.MONEY, 'Cost per click')]
    ]);

    const columns = [
      { propertyName: 'revenue' },
      { propertyName: 'clicks' },
      { propertyName: 'costPerClick' }
    ];

    const result = groupVisualizationColumnKeysByFormat({ columns, modelFieldsMap });

    expect(result.map((g) => g.groupId)).toEqual([
      FieldRenderFormat.MONEY,
      FieldRenderFormat.NUMBER,
      FieldRenderFormat.MONEY + '_cost'
    ]);
  });

  it('handles undefined input gracefully', () => {
    const result = groupVisualizationColumnKeysByFormat({});
    expect(result).toEqual([]);
  });
});
