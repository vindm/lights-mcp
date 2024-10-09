import { FieldRenderFormat } from '#/packages/model-field/types/ModelField';
import { getCurrencyConfig } from '#/packages/ui';
import { getFormatUnit } from '../getFormatUnit';

jest.mock('../../../../ui/src/utils/format/getCurrencyConfig', () => ({
  getCurrencyConfig: jest.fn()
}));

describe('getFormatUnit', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return "%" for PERCENTAGE format', () => {
    const result = getFormatUnit(FieldRenderFormat.PERCENTAGE);
    expect(result).toBe('%');
  });

  it('should return currency sign for MONEY format', () => {
    (getCurrencyConfig as jest.Mock).mockReturnValue({ sign: '$' });
    const result = getFormatUnit(FieldRenderFormat.MONEY, 'USD');
    expect(result).toBe('$');
    expect(getCurrencyConfig).toHaveBeenCalledWith('USD');
  });

  it('should return currency sign for USD format', () => {
    (getCurrencyConfig as jest.Mock).mockReturnValue({ sign: '$' });
    const result = getFormatUnit(FieldRenderFormat.USD, 'USD');
    expect(result).toBe('$');
    expect(getCurrencyConfig).toHaveBeenCalledWith('USD');
  });

  it('should return undefined for non-numeric formats', () => {
    const result = getFormatUnit(FieldRenderFormat.STRING);
    expect(result).toBeUndefined();
  });

  it('should return undefined for numeric formats without unit', () => {
    const result = getFormatUnit(FieldRenderFormat.NUMBER);
    expect(result).toBeUndefined();
  });

  it('should return currency sign for MONEY format with different currency', () => {
    (getCurrencyConfig as jest.Mock).mockReturnValue({ sign: '€' });
    const result = getFormatUnit(FieldRenderFormat.MONEY, 'EUR');
    expect(result).toBe('€');
    expect(getCurrencyConfig).toHaveBeenCalledWith('EUR');
  });

  it('should handle undefined currency for MONEY format', () => {
    (getCurrencyConfig as jest.Mock).mockReturnValue({ sign: '$' });
    const result = getFormatUnit(FieldRenderFormat.MONEY);
    expect(result).toBe('$');
    expect(getCurrencyConfig).toHaveBeenCalledWith(undefined);
  });

  it('should handle undefined currency for USD format', () => {
    (getCurrencyConfig as jest.Mock).mockReturnValue({ sign: '$' });
    const result = getFormatUnit(FieldRenderFormat.USD);
    expect(result).toBe('$');
    expect(getCurrencyConfig).toHaveBeenCalledWith(undefined);
  });
});
