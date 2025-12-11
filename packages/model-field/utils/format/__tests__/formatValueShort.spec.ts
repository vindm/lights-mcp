import { FieldRenderFormat } from '#/packages/model-field/types/ModelField';
import { formatValueShort } from '../formatValueShort';

describe('formatValueShort', () => {
  it('should return "None" for null or undefined value', () => {
    // @ts-expect-error Testing invalid input
    expect(formatValueShort(null)).toBe('None');
    // @ts-expect-error Testing invalid input
    expect(formatValueShort(undefined)).toBe('None');
  });

  it('should return value as is for STRING and FACEBOOK_PAGE formats', () => {
    expect(formatValueShort('test', { format: FieldRenderFormat.STRING })).toBe('test');
    expect(formatValueShort('test', { format: FieldRenderFormat.FACEBOOK_PAGE })).toBe('test');
  });

  it('should format value as URL for URL format', () => {
    // Assuming formatURLLabel is defined globally or in scope
    expect(formatValueShort('http://example.com', { format: FieldRenderFormat.URL })).toEqual(
      'example.com'
    );
  });

  test.each([
    [538, '538%'],
    [10, '10%'],
    [5.84, '6%'],
    [0.5, '0.5%'],
    [0.009, '0%'],
    [0.0091, '0%'],
    [0.0099, '0%'],
    [0.0001, '0%']
  ])('should format value as percentage for PERCENTAGE format', (value, expected) => {
    expect(formatValueShort(value / 100, { format: FieldRenderFormat.PERCENTAGE })).toEqual(
      expected
    );
    expect(formatValueShort(0 - value / 100, { format: FieldRenderFormat.PERCENTAGE })).toEqual(
      expected === '0%' ? expected : `−${expected}`
    );
  });

  test.each([
    [190000.9, '190k'],
    [190000, '190k'],
    [1500, '1.5k'],
    [1050, '1.1k'],
    [1000, '1k'],
    [999, '999'],
    [537.94, '538'],
    [10, '10'],
    [0.95559, '0.96'],
    [0.5, '0.5'],
    [0.009, '0.01'],
    [0.0091, '0.01'],
    [0.0099, '0.01'],
    [0.0001, '0.01']
  ])('should format value as USD for USD and MONEY formats', (value, expected) => {
    expect(formatValueShort(value, { format: FieldRenderFormat.USD })).toEqual(`$${expected}`);
    expect(formatValueShort(value, { format: FieldRenderFormat.MONEY })).toEqual(`$${expected}`);
    expect(formatValueShort(0 - value, { format: FieldRenderFormat.USD })).toEqual(`−$${expected}`);
    expect(formatValueShort(0 - value, { format: FieldRenderFormat.MONEY })).toEqual(
      `−$${expected}`
    );
  });

  test.each([
    [190000.9, '190k'],
    [190000, '190k'],
    [1500, '1.5k'],
    [1050, '1.05k'],
    [1000, '1k'],
    [999, '999'],
    [537.94, '537.9'],
    [10, '10'],
    [0.95559, '0.956'],
    [0.5, '0.5'],
    [0.009, '0.01'],
    [0.0091, '0.01'],
    [0.0099, '0.01'],
    [0.0001, '0.01']
  ])('should format value as number for NUMBER formats', (value, expected) => {
    expect(formatValueShort(value, { format: FieldRenderFormat.NUMBER })).toEqual(`${expected}`);
    expect(formatValueShort(0 - value, { format: FieldRenderFormat.NUMBER })).toEqual(
      `−${expected}`
    );
  });

  test.each([
    [190000.9, '190k'],
    [190000, '190k'],
    [1500, '1.5k'],
    [1050, '1.05k'],
    [1000, '1k'],
    [999, '999.0'],
    [537.94, '537.94'],
    [10, '10.0'],
    [0.95559, '0.956'],
    [0.5, '0.5'],
    [0.009, '0.01'],
    [0.0091, '0.01'],
    [0.0099, '0.01'],
    [0.0001, '0.01']
  ])('should format value as number for FLOAT formats', (value, expected) => {
    expect(formatValueShort(value, { format: FieldRenderFormat.FLOAT })).toEqual(`${expected}`);
    expect(formatValueShort(0 - value, { format: FieldRenderFormat.FLOAT })).toEqual(
      `−${expected}`
    );
  });

  it('should return value as is for unrecognized format', () => {
    // @ts-expect-error Testing invalid input
    expect(formatValueShort('test', 999)).toBe('test');
  });
});
