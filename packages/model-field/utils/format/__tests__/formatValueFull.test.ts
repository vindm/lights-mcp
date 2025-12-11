import { FieldRenderFormat } from '#/packages/model-field/types/ModelField';
import { formatValueFull } from '../formatValueFull';

describe('formatValueFull', () => {
  test.each([
    [null, undefined],
    ['', undefined],
    [undefined, undefined],
    [NaN, FieldRenderFormat.NUMBER]
  ])('should return "None" for %s value', (input, format) => {
    const result = formatValueFull(input, { format });
    expect(result).toBe('None');
  });

  it('should return value for STRING format', () => {
    const result = formatValueFull('example', { format: FieldRenderFormat.STRING });
    expect(result).toBe('example');
  });

  it('should return value for FACEBOOK_PAGE format', () => {
    const result = formatValueFull('example', { format: FieldRenderFormat.FACEBOOK_PAGE });
    expect(result).toBe('example');
  });

  test.each([
    ['example.com', 'example.com'],
    ['http://example.com/', 'example.com'],
    ['https://example.com/', 'example.com'],
    ['https://example.com/test?foo=bar', 'example.com/test?foo=bar'],
    ['http://example.com/test', 'example.com/test'],
    ['https://example.com/test/', 'example.com/test']
  ])('should format URL for URL format: %s', (input, expected) => {
    const result = formatValueFull(input, { format: FieldRenderFormat.URL });
    expect(result).toBe(expected);
  });

  test.each([
    [true, 'Yes'],
    ['foo', 'Yes']
  ])('should return "Yes" for BOOLEAN true value: %s', (input, expected) => {
    // @ts-expect-error Testing invalid input
    const result = formatValueFull(input, { format: FieldRenderFormat.BOOLEAN });
    expect(result).toBe(expected);
  });

  it('should return "No" for BOOLEAN false value', () => {
    // @ts-expect-error Testing invalid input
    const result = formatValueFull(false, { format: FieldRenderFormat.BOOLEAN });
    expect(result).toBe('No');
  });

  test.each([
    [0.123, '12.3%'],
    [0.0123, '1.23%'],
    [0.0126, '1.26%'],
    [0.00129, '0.13%']
  ])('should format percentage for PERCENTAGE format > 0.001: %s', (input, expected) => {
    const result = formatValueFull(input, { format: FieldRenderFormat.PERCENTAGE });
    expect(result).toBe(expected);
  });

  test.each([
    [0.0009, '0.09%'],
    [0.00009, '0.01%'],
    [0.00001232, '0%'],
    [0.000009, '0%']
  ])('should format small percentage for PERCENTAGE format < 0.001: %s', (input, expected) => {
    const result = formatValueFull(input, { format: FieldRenderFormat.PERCENTAGE });
    expect(result).toBe(expected);
  });

  test.each([
    [123.45, '$123.45'],
    [0.45, '$0.45'],
    [1000000, '$1,000,000'],
    [0.00123, '$0'],
    [9.99, '$9.99'],
    [9.123, '$9.12']
  ])('should format currency for USD format: %s', (input, expected) => {
    const result = formatValueFull(input, { format: FieldRenderFormat.USD, currency: 'USD' });
    expect(result).toBe(expected);
  });

  test.each([
    [12345.678, '12,345.68'],
    [9.876, '9.88']
  ])('should format number for NUMBER format: %s', (input, expected) => {
    const result = formatValueFull(input, { format: FieldRenderFormat.NUMBER });
    expect(result).toBe(expected);
  });

  test.each([
    [12345.678, '12,345.68'],
    [9.876, '9.88'],
    [0.123, '0.12'],
    [1000000.5, '1,000,000.5']
  ])('should format float for FLOAT format: %s', (input, expected) => {
    const result = formatValueFull(input, { format: FieldRenderFormat.FLOAT });
    expect(result).toBe(expected);
  });

  it('should return value for unrecognized format', () => {
    const result = formatValueFull('example', { format: 'UNKNOWN' as FieldRenderFormat });
    expect(result).toBe('example');
  });
});
