import { format as numeral } from 'd3-format';

export enum FORMAT {
  STRING = 'STRING',
  URL = 'URL',
  FACEBOOK_PAGE = 'FACEBOOK_PAGE',
  PERCENTAGE = 'PERCENTAGE',
  USD = 'USD',
  NUMBER = 'NUMBER',
  FLOAT = 'FLOAT'
}

export const formatURLLabel = (label: string) =>
  (label || '').replace(/^(https?:\/\/)?(www.?)?/, '');

export function getFullMetricValueLabel(value: string | number, format?: FORMAT) {
  if (value == null) {
    return 'None';
  }

  if (format === FORMAT.STRING || format === FORMAT.FACEBOOK_PAGE) {
    return value;
  }

  if (format == FORMAT.URL) {
    return formatURLLabel(value as string);
  }

  const numericValue = value as number;

  if (format == FORMAT.PERCENTAGE) {
    return numeral('.5~%')(numericValue);
  }

  if (format === FORMAT.USD) {
    return numeral(numericValue < 1 ? '$.5~f' : '$,.2~f')(numericValue);
  }

  if (format === FORMAT.NUMBER || format === FORMAT.FLOAT) {
    return numeral(',~')(numericValue);
  }

  return value;
}

export function getShortMetricValueLabel(value: string | number, format?: FORMAT) {
  if (value == null) {
    return 'None';
  }

  if (format === FORMAT.STRING || format === FORMAT.FACEBOOK_PAGE) {
    return value;
  }

  if (format == FORMAT.URL) {
    return formatURLLabel(value as string);
  }

  const numericValue = value as number;

  if (format == FORMAT.PERCENTAGE) {
    return numeral('.1~%')(numericValue);
  }

  if (format == FORMAT.USD) {
    return numeral(numericValue < 1 ? '$.3~f' : '$.2~s')(numericValue);
  }

  if (format === FORMAT.NUMBER || format === FORMAT.FLOAT) {
    return numeral('.2~s')(numericValue);
  }

  return value;
}
