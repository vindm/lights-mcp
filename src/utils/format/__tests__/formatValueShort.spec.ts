import { FieldRenderFormat } from '#/src/types/ModelField';
import { formatValueShort } from '../formatValueShort';

describe('formatValueShort', () => {
  it('should return "None" for null or undefined value', () => {
    expect(formatValueShort(null)).toBe('None');
    expect(formatValueShort(undefined)).toBe('None');
  });

  it('should return value as is for STRING and FACEBOOK_PAGE formats', () => {
    expect(formatValueShort('test', FieldRenderFormat.STRING)).toBe('test');
    expect(formatValueShort('test', FieldRenderFormat.FACEBOOK_PAGE)).toBe('test');
  });

  it('should format value as URL for URL format', () => {
    // Assuming formatURLLabel is defined globally or in scope
    expect(formatValueShort('http://example.com', FieldRenderFormat.URL)).toEqual('example.com');
  });

  test.each([
    [538, '538%'],
    [10, '10%'],
    [5.84, '5.84%'],
    [0.5, '0.5%'],
    [0.009, '0.01%'],
    [0.0091, '0.01%'],
    [0.0099, '0.01%'],
    [0.0001, '0.01%'],
    [-0.0001, '−0.01%']
  ])('should format value as percentage for PERCENTAGE format', (value, expected) => {
    console.log(
      formatValueShort(value / 100, FieldRenderFormat.PERCENTAGE),
      `${expected}%`,
      `${expected}%` === formatValueShort(value / 100, FieldRenderFormat.PERCENTAGE)
    );
    expect(formatValueShort(value / 100, FieldRenderFormat.PERCENTAGE)).toEqual(expected);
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
    expect(formatValueShort(value, FieldRenderFormat.USD)).toEqual(`$${expected}`);
    expect(formatValueShort(value, FieldRenderFormat.MONEY)).toEqual(`$${expected}`);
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
    expect(formatValueShort(value, FieldRenderFormat.NUMBER)).toEqual(`${expected}`);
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
    expect(formatValueShort(value, FieldRenderFormat.FLOAT)).toEqual(`${expected}`);
  });

  it('should return value as is for unrecognized format', () => {
    expect(formatValueShort('test', 999)).toBe('test');
  });
});
