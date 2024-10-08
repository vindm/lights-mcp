import { FieldRenderFormat } from '#/packages/model-fields/types/ModelField';
import { createAxisKeyOptions } from '../createAxisKeyOptions';

describe('createAxisKeyOptions', () => {
  const mockColumns = [
    { propertyName: 'revenue' },
    { propertyName: 'clicks' },
    { propertyName: 'ctr' }
  ];

  const mockModelFieldsMap = new Map([
    ['revenue', { name: 'Revenue', renderFormat: FieldRenderFormat.USD }],
    ['clicks', { name: 'Clicks', renderFormat: FieldRenderFormat.NUMBER }],
    ['ctr', { name: 'CTR', renderFormat: FieldRenderFormat.PERCENTAGE }]
  ]);

  it('should return an empty array when columns are empty', () => {
    // @ts-expect-error - we don't need to provide all properties
    const result = createAxisKeyOptions([], mockModelFieldsMap);
    expect(result).toEqual([]);
  });

  it('should return correct options when columns are provided and modelFieldsMap is defined', () => {
    // @ts-expect-error - we don't need to provide all properties
    const result = createAxisKeyOptions(mockColumns, mockModelFieldsMap);
    expect(result).toHaveLength(3);
    expect(result[0].value).toBe('revenue');
    expect(result[0].group).toBe('Monetary');
    expect(result[1].value).toBe('clicks');
    expect(result[1].group).toBe('Numbers');
    expect(result[2].value).toBe('ctr');
    expect(result[2].group).toBe('Percents');
  });

  it('should return options with empty group when modelFieldsMap is undefined', () => {
    // @ts-expect-error - we don't need to provide all properties
    const result = createAxisKeyOptions(mockColumns, undefined);
    expect(result).toHaveLength(3);
    expect(result[0].group).toBe('');
    expect(result[1].group).toBe('');
    expect(result[2].group).toBe('');
  });

  it('should respect the limit parameter', () => {
    // @ts-expect-error - we don't need to provide all properties
    const result = createAxisKeyOptions(mockColumns, mockModelFieldsMap, 2);
    expect(result).toHaveLength(2);
    expect(result[0].value).toBe('revenue');
    expect(result[1].value).toBe('clicks');
  });

  it('should handle unknown render formats gracefully', () => {
    const customModelFieldsMap = new Map([
      ['unknown', { name: 'Unknown', renderFormat: 'UNKNOWN_FORMAT' }]
    ]);
    const customColumns = [{ propertyName: 'unknown' }];
    // @ts-expect-error - we don't need to provide all properties
    const result = createAxisKeyOptions(customColumns, customModelFieldsMap);
    expect(result).toHaveLength(1);
    expect(result[0].group).toBe('');
  });
});
