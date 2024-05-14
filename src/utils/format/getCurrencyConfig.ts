import { getClientLanguage } from '#/src/utils/getClientLanguage';

const rx = /^(0(?:.*))|((?:.*)0)/;

export const getCurrencyConfig = (
  currency: Intl.NumberFormatOptions['currency'],
  locale: Intl.LocalesArgument
) => {
  const label = (0).toLocaleString(locale || getClientLanguage(), {
    style: 'currency',
    currency: currency || 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  });

  const [_, postfixLabel, prefixLabel] = rx.exec(label) || [];

  const prefix = prefixLabel?.replace(/\d/g, '');
  const postfix = postfixLabel?.replace(/\d/g, '');
  const sign = label.replace(/\d/g, '').trim();

  return {
    sign,
    prefix,
    postfix
  };
};
