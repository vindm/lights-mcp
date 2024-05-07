import { format as numeral } from 'd3-format';
import { MetricsDropdownOption } from '#/src/components/metrics/MetricsDropdown';
import { FieldRenderFormat, ModelField } from '#/src/types/ModelField';

export const formatURLLabel = (label: string) =>
  (label || '').replace(/^(https?:\/\/)?(www.?)?/, '');

export function getFullMetricValueLabel(value: string | number, format?: FieldRenderFormat) {
  if (value === null || value === '') {
    return 'None';
  }

  if (format === FieldRenderFormat.STRING || format === FieldRenderFormat.FACEBOOK_PAGE) {
    return value;
  }

  if (format == FieldRenderFormat.URL) {
    return formatURLLabel(value as string);
  }

  if (format === FieldRenderFormat.BOOLEAN) {
    return value ? 'Yes' : 'No';
  }

  const numericValue = value as number;

  if (format == FieldRenderFormat.PERCENTAGE) {
    return numeral(numericValue < 0.01 ? '.3~%' : '.2~%')(numericValue);
  }

  if (format === FieldRenderFormat.USD) {
    return numeral(numericValue < 1 ? '$.5~f' : '$,.2~f')(numericValue);
  }

  if (format === FieldRenderFormat.NUMBER || format === FieldRenderFormat.FLOAT) {
    return numericValue < 10 ? numeral(',.5~f')(numericValue) : numeral(',.2~f')(numericValue);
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
    return numeral(numericValue < 1 ? '.2~%' : '.2~%')(numericValue);
  }

  if (format == FieldRenderFormat.USD) {
    return numeral(numericValue < 1 ? '$.2~f' : '$.2~s')(numericValue);
  }

  if (format === FieldRenderFormat.NUMBER || format === FieldRenderFormat.FLOAT) {
    return numeral(numericValue < 1 ? '.3~f' : '.2~s')(numericValue);
  }

  return value;
}

export function getMeasurementOptions(
  modelFields?: ModelField[]
): MetricsDropdownOption[] | undefined {
  const measurementFilter = (it: ModelField) =>
    ['MEASUREMENT', 'CALCULATED'].includes(it.fieldType) && it.visible;

  return modelFields?.filter(measurementFilter).map((it) => ({
    label: it.name,
    value: it.propertyName,
    group: it.groupName,
    description: it.description
  }));
}
