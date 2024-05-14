import { ModelField } from '#/src/types/ModelField';
import { formatValueFull } from '#/src/utils/format/formatValueFull';
import { formatValueShort } from '#/src/utils/format/formatValueShort';

export const LINE_METRICS_LIMIT = 1;
export const axisTickFormat = (
  propertyName: string,
  value: any,
  modelFields?: ModelField[],
  currency?: string
) => {
  const renderFormat = modelFields?.find((it) => it.propertyName == propertyName)?.renderFormat;

  return formatValueShort(value, renderFormat, currency);
};
export const getFieldLabel = (
  propertyName: string,
  value: any,
  modelFields: ModelField[],
  currency?: string
) => {
  const format = modelFields?.find((it) => it.propertyName === propertyName)?.renderFormat;

  return formatValueFull(value, format, currency);
};
