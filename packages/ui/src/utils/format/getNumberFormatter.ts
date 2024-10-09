import { FormatLocaleObject, formatLocale } from 'd3-format';
import { getCurrencyConfig } from '#/packages/ui/src/utils/format/getCurrencyConfig';

export const getNumberFormatter = (
  currency?: Intl.NumberFormatOptions['currency'],
  locale?: Intl.LocalesArgument
): FormatLocaleObject['format'] => {
  const currencyConfig = getCurrencyConfig(currency, locale);

  return formatLocale({
    thousands: ',',
    decimal: '.',
    grouping: [3],
    currency: [currencyConfig.prefix || '', currencyConfig.postfix || '']
  }).format;
};
