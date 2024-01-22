import { format as numeral } from 'd3-format';
import { FieldRenderFormat } from '#/src/types/ModelField';

export const formatURLLabel = (label: string) =>
  (label || '').replace(/^(https?:\/\/)?(www.?)?/, '');

export function getFullMetricValueLabel(value: string | number, format?: FieldRenderFormat) {
  if (value == null) {
    return 'None';
  }

  if (format === FieldRenderFormat.STRING || format === FieldRenderFormat.FACEBOOK_PAGE) {
    return value;
  }

  if (format == FieldRenderFormat.URL) {
    return formatURLLabel(value as string);
  }

  const numericValue = value as number;

  if (format == FieldRenderFormat.PERCENTAGE) {
    return numeral('.5~%')(numericValue);
  }

  if (format === FieldRenderFormat.USD) {
    return numeral(numericValue < 1 ? '$.5~f' : '$,.2~f')(numericValue);
  }

  if (format === FieldRenderFormat.NUMBER || format === FieldRenderFormat.FLOAT) {
    return numeral(',~')(numericValue);
  }

  return value;
}

export function getShortMetricValueLabel(value: string | number, format?: FieldRenderFormat) {
  if (value == null) {
    return 'None';
  }

  if (format === FieldRenderFormat.STRING || format === FieldRenderFormat.FACEBOOK_PAGE) {
    return value;
  }

  if (format == FieldRenderFormat.URL) {
    return formatURLLabel(value as string);
  }

  const numericValue = value as number;

  if (format == FieldRenderFormat.PERCENTAGE) {
    return numeral('.1~%')(numericValue);
  }

  if (format == FieldRenderFormat.USD) {
    return numeral(numericValue < 1 ? '$.3~f' : '$.2~s')(numericValue);
  }

  if (format === FieldRenderFormat.NUMBER || format === FieldRenderFormat.FLOAT) {
    return numeral('.2~s')(numericValue);
  }

  return value;
}
