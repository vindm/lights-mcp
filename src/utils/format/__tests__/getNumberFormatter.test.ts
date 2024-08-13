import { formatLocale } from 'd3-format';
import { getCurrencyConfig } from '#/src/utils/format/getCurrencyConfig';
import { getNumberFormatter } from '../getNumberFormatter';

jest.mock('../getCurrencyConfig', () => ({
  getCurrencyConfig: jest.fn()
}));

jest.mock('d3-format', () => ({
  ...jest.requireActual('d3-format'),
  formatLocale: jest.fn()
}));

describe('getNumberFormatter', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return a formatter with default currency config', () => {
    (getCurrencyConfig as jest.Mock).mockReturnValue({
      prefix: '$',
      postfix: ''
    });

    const formatMock = jest.fn();
    (formatLocale as jest.Mock).mockReturnValue({ format: formatMock });

    const formatter = getNumberFormatter('USD', 'en-US');
    expect(getCurrencyConfig).toHaveBeenCalledWith('USD', 'en-US');
    expect(formatLocale).toHaveBeenCalledWith({
      thousands: ',',
      decimal: '.',
      grouping: [3],
      currency: ['$', '']
    });
    expect(formatter).toBe(formatMock);
  });

  it('should return a formatter with custom currency config', () => {
    (getCurrencyConfig as jest.Mock).mockReturnValue({
      prefix: '€',
      postfix: ''
    });

    const formatMock = jest.fn();
    (formatLocale as jest.Mock).mockReturnValue({ format: formatMock });

    const formatter = getNumberFormatter('EUR', 'de-DE');
    expect(getCurrencyConfig).toHaveBeenCalledWith('EUR', 'de-DE');
    expect(formatLocale).toHaveBeenCalledWith({
      thousands: ',',
      decimal: '.',
      grouping: [3],
      currency: ['€', '']
    });
    expect(formatter).toBe(formatMock);
  });

  it('should return a formatter with undefined currency and locale', () => {
    (getCurrencyConfig as jest.Mock).mockReturnValue({
      prefix: '$',
      postfix: ''
    });

    const formatMock = jest.fn();
    (formatLocale as jest.Mock).mockReturnValue({ format: formatMock });

    const formatter = getNumberFormatter();
    expect(getCurrencyConfig).toHaveBeenCalledWith(undefined, undefined);
    expect(formatLocale).toHaveBeenCalledWith({
      thousands: ',',
      decimal: '.',
      grouping: [3],
      currency: ['$', '']
    });
    expect(formatter).toBe(formatMock);
  });

  it('should correctly format numbers', () => {
    (getCurrencyConfig as jest.Mock).mockReturnValue({
      prefix: '$',
      postfix: ''
    });

    const formatMock = jest
      .fn()
      .mockImplementation((format: string) => (n: number) => `formatted-${n}`);
    (formatLocale as jest.Mock).mockReturnValue({ format: formatMock });

    const formatter = getNumberFormatter('USD', 'en-US');
    const formattedValue = formatter('$,.2f')(1234.56);
    expect(formattedValue).toBe('formatted-1234.56');
  });
});
