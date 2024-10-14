import { FieldRenderFormat } from '#/packages/model-field/types/ModelField';
import { formatURLLabel } from '#/packages/ui/src/utils/format/formatURLLabel';
import { getNumberFormatter } from '#/packages/ui/src/utils/format/getNumberFormatter';
import { formatValueFull } from '../formatValueFull';

jest.mock('../../../../ui/src/utils/format/formatURLLabel', () => ({
  formatURLLabel: jest.fn()
}));

jest.mock('../../../../ui/src/utils/format/getNumberFormatter', () => ({
  getNumberFormatter: jest.fn()
}));

describe('formatValueFull', () => {
  let numeralMock: jest.Mock;

  beforeEach(() => {
    numeralMock = jest.fn().mockImplementation((format) => {
      return (value: any) => `${format}(${value})`;
    });
    (getNumberFormatter as jest.Mock).mockReturnValue(numeralMock);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should return "None" for null value', () => {
    // @ts-expect-error Testing invalid input
    const result = formatValueFull(null);
    expect(result).toBe('None');
  });

  it('should return "None" for empty string value', () => {
    const result = formatValueFull('');
    expect(result).toBe('None');
  });

  it('should return "None" for NaN numeric value', () => {
    const result = formatValueFull(NaN, FieldRenderFormat.NUMBER);
    expect(result).toBe('None');
  });

  it('should return value for STRING format', () => {
    const result = formatValueFull('example', FieldRenderFormat.STRING);
    expect(result).toBe('example');
  });

  it('should return value for FACEBOOK_PAGE format', () => {
    const result = formatValueFull('example', FieldRenderFormat.FACEBOOK_PAGE);
    expect(result).toBe('example');
  });

  it('should format URL for URL format', () => {
    (formatURLLabel as jest.Mock).mockReturnValue('formatted-url');
    const result = formatValueFull('http://example.com', FieldRenderFormat.URL);
    expect(result).toBe('formatted-url');
    expect(formatURLLabel).toHaveBeenCalledWith('http://example.com');
  });

  it('should return "Yes" for BOOLEAN true value', () => {
    // @ts-expect-error Testing invalid input
    const result = formatValueFull(true, FieldRenderFormat.BOOLEAN);
    expect(result).toBe('Yes');
  });

  it('should return "No" for BOOLEAN false value', () => {
    // @ts-expect-error Testing invalid input
    const result = formatValueFull(false, FieldRenderFormat.BOOLEAN);
    expect(result).toBe('No');
  });

  it('should format percentage for PERCENTAGE format', () => {
    const result = formatValueFull(0.123, FieldRenderFormat.PERCENTAGE);
    expect(result).toBe('.2~%(0.123)');
  });

  it('should format small percentage for PERCENTAGE format', () => {
    const result = formatValueFull(0.009, FieldRenderFormat.PERCENTAGE);
    expect(result).toBe('.3~%(0.009)');
  });

  it('should format currency for USD format', () => {
    const result = formatValueFull(123.45, FieldRenderFormat.USD, 'USD');
    expect(result).toBe('$,.2~f(123.45)');
  });

  it('should format small currency for USD format', () => {
    const result = formatValueFull(0.45, FieldRenderFormat.USD, 'USD');
    expect(result).toBe('$.5~f(0.45)');
  });

  it('should format number for NUMBER format', () => {
    const result = formatValueFull(12345.678, FieldRenderFormat.NUMBER);
    expect(result).toBe(',.2~f(12345.678)');
  });

  it('should format small number for NUMBER format', () => {
    const result = formatValueFull(9.876, FieldRenderFormat.NUMBER);
    expect(result).toBe(',.5~f(9.876)');
  });

  it('should format float for FLOAT format', () => {
    const result = formatValueFull(12345.678, FieldRenderFormat.FLOAT);
    expect(result).toBe(',.2~f(12345.678)');
  });

  it('should format small float for FLOAT format', () => {
    const result = formatValueFull(9.876, FieldRenderFormat.FLOAT);
    expect(result).toBe(',.5~f(9.876)');
  });

  it('should return value for unrecognized format', () => {
    const result = formatValueFull('example', 'UNKNOWN' as FieldRenderFormat);
    expect(result).toBe('example');
  });
});
