import { getCurrencyConfig } from '../getCurrencyConfig';

describe('getCurrencyConfig', () => {
  it('should return correct config for USD with en-US locale', () => {
    const result = getCurrencyConfig('USD', 'en-US');
    expect(result).toEqual({
      sign: '$',
      prefix: '$',
      postfix: undefined
    });
  });

  it('should return correct config for EUR with de-DE locale', () => {
    const result = getCurrencyConfig('EUR', 'de-DE');
    expect(result).toEqual({
      sign: '€',
      prefix: undefined,
      postfix: '€'
    });
  });

  it('should return correct config for JPY with ja-JP locale', () => {
    const result = getCurrencyConfig('JPY', 'ja-JP');
    expect(result).toEqual({
      sign: '￥',
      prefix: '￥',
      postfix: undefined
    });
  });

  it('should return correct config for GBP with en-GB locale', () => {
    const result = getCurrencyConfig('GBP', 'en-GB');
    expect(result).toEqual({
      sign: '£',
      prefix: '£',
      postfix: undefined
    });
  });

  it('should return correct config for USD with default locale', () => {
    const result = getCurrencyConfig('USD');
    expect(result).toEqual({
      sign: '$',
      prefix: '$',
      postfix: undefined
    });
  });

  it('should return correct config for undefined currency with default locale', () => {
    const result = getCurrencyConfig(undefined);
    expect(result).toEqual({
      sign: '$',
      prefix: '$',
      postfix: undefined
    });
  });

  it('should return correct config for undefined currency and locale', () => {
    const result = getCurrencyConfig(undefined, undefined);
    expect(result).toEqual({
      sign: '$',
      prefix: '$',
      postfix: undefined
    });
  });

  it('should handle currency symbols with spaces', () => {
    const result = getCurrencyConfig('INR', 'en-IN');
    expect(result).toEqual({
      sign: '₹',
      prefix: '₹',
      postfix: undefined
    });
  });
});
